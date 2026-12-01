#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
[Wakhtâane] Test de bout en bout + semis de données de test.

Scénario exécuté contre le serveur dev en cours (http://localhost:3000) :
  1. Inscription du compte de test (fatou / wakhtaane123)
  2. Upload d'une image via /api/upload/post-images
  3. Publication d'un post texte + d'un post avec image
  4. Lecture du feed (GET /api/posts) — doit contenir les 2 posts
  5. Pages HTML : / (feed connecté) et /profil/fatou

Chaque étape valide le code HTTP et le corps JSON. Le script ÉCHOUE avec un
résumé clair si quelque chose ne va pas — il ne crée rien de plus.
"""

import json
import time
import urllib.request
import urllib.error
from http.cookiejar import CookieJar

BASE = "http://localhost:3000"
COMPTE = {
    "email": "fatou@exemple.com",
    "pseudo": "fatou",
    "prenoms": "Fatou",
    "nom": "Ndiaye",
    "motDePasse": "wakhtaane123",
}
IMAGE_SOURCE = "public/uploads/posts/1786545191539-cr4795eu.png"

# Ouvertureur HTTP avec gestion automatique des cookies (Set-Cookie du JWT)
# ⚠️ Un SEUL jar partagé : le suivi de redirection et les lectures « brutes »
#    doivent voir les mêmes cookies, sinon on teste un faux « invité ».
JAR = CookieJar()
opener = urllib.request.build_opener(
    urllib.request.HTTPCookieProcessor(JAR)
)
opener.addheaders = [("User-Agent", "test-wakhtaane/1.0")]

resultats = []


def etape(nom, condition, detail=""):
    resultats.append((nom, bool(condition), detail))
    marque = "OK " if condition else "ÉCHEC"
    print(f"[{marque}] {nom}" + (f" — {detail}" if detail else ""))


def requete(methode, chemin, donnees=None, multipart=None, suivre=True):
    """Envoie une requête ; renvoie (status, corps_texte, url_finale)."""
    url = BASE + chemin
    entetes = {}
    if donnees is not None:
        corps = json.dumps(donnees).encode("utf-8")
        entetes["Content-Type"] = "application/json"
    elif multipart is not None:
        corps, content_type = multipart
        entetes["Content-Type"] = content_type
    else:
        corps = None
    req = urllib.request.Request(url, data=corps, headers=entetes,
                                 method=methode)

    classe_redirect = urllib.request.HTTPRedirectHandler
    if not suivre:
        # Pas de suivi : on veut lire le status brut (ex. 307 du proxy).
        # On réutilise le MÊME jar (cookie d'auth conservé).
        opener_ = urllib.request.build_opener(
            urllib.request.HTTPCookieProcessor(JAR),
            type("PasDeRedirect", (classe_redirect,),
                 {"redirect_request": lambda self, *a, **k: None})(),
        )
        opener_.addheaders = [("User-Agent", "test-wakhtaane/1.0")]
        try:
            rep = opener_.open(req, timeout=60)
        except urllib.error.HTTPError as e:
            return e.code, e.read().decode("utf-8", "replace"), url
        return rep.getcode(), rep.read().decode("utf-8", "replace"), rep.geturl()
    try:
        rep = opener.open(req, timeout=60)
        return rep.getcode(), rep.read().decode("utf-8", "replace"), rep.geturl()
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", "replace"), url


def corps_multipart(chemin_fichier):
    """Construit un corps multipart/form-data avec un seul champ 'images'."""
    frontiere = "----FrontiereWakhtaaneTest"
    with open(chemin_fichier, "rb") as f:
        contenu = f.read()
    nom = chemin_fichier.split("/")[-1]
    ctype = "image/png" if nom.lower().endswith(".png") else "image/jpeg"
    entete = (f"--{frontiere}\r\n"
              f'Content-Disposition: form-data; name="images"; '
              f'filename="{nom}"\r\n'
              f"Content-Type: {ctype}\r\n\r\n").encode("utf-8")
    corps = entete + contenu + f"\r\n--{frontiere}--\r\n".encode("utf-8")
    return corps, f"multipart/form-data; boundary={frontiere}"


def attendre_serveur(secondes=150):
    """Attend que le serveur réponde (compilation Turbopack des premières pages)."""
    debut = time.time()
    while time.time() - debut < secondes:
        try:
            code, _, _ = requete("GET", "/connexion", suivre=False)
            if code in (200, 307):
                return True
        except Exception:
            pass
        time.sleep(2)
    return False


def principal():
    print("=== Attente du serveur (compilation des premières pages)…")
    if not attendre_serveur():
        etape("serveur joignable", False, "aucune réponse sous 150 s")
        return

    # --- 0. Pages publiques (invité) ------------------------------------
    code, corps, _ = requete("GET", "/", suivre=False)
    etape("GET / (invité) redirige vers /connexion",
          code in (307, 302), f"status {code}")

    code, corps, _ = requete("GET", "/connexion", suivre=False)
    etape("GET /connexion (invité) = 200", code == 200, f"status {code}")

    # --- 1. Inscription (ou connexion si le compte de test existe déjà) ----
    code, corps, _ = requete("POST", "/api/auth/inscription", COMPTE)
    donnees = json.loads(corps) if corps.startswith("{") else {}
    utilisateur = donnees.get("donnees", {}).get("utilisateur", {})
    if not donnees.get("ok"):
        # Compte déjà créé (relance du script) → on se connecte directement
        code, corps, _ = requete("POST", "/api/auth/connexion",
                                 {"identifiant": "fatou",
                                  "motDePasse": "wakhtaane123"})
        donnees = json.loads(corps) if corps.startswith("{") else {}
        utilisateur = donnees.get("donnees", {}).get("utilisateur", {})
    etape("compte de test fatou prêt (cookie posé)",
          donnees.get("ok") and utilisateur.get("pseudo") == "fatou",
          f"status {code}")

    # --- 2. Semis des données (une seule fois : si le feed est vide) -------
    code, corps, _ = requete("GET", "/api/posts?page=1&limite=10")
    total_avant = json.loads(corps).get("donnees", {}).get("total", -1) if corps.startswith("{") else -1

    if total_avant == 0:
        # --- 2a. Upload d'une image ----------------------------------------
        code, corps, _ = requete("POST", "/api/upload/post-images",
                                 multipart=corps_multipart(IMAGE_SOURCE))
        donnees = json.loads(corps) if corps.startswith("{") else {}
        medias = donnees.get("donnees", {}).get("medias", [])
        etape("upload image (1 média avec dimensions)",
              donnees.get("ok") and len(medias) == 1 and medias[0].get("largeur"),
              f"status {code}, url={medias[0].get('url') if medias else '-'}")

        # --- 2b. Publication texte + image --------------------------------
        code, corps, _ = requete("POST", "/api/posts", {
            "contenu": ("Bienvenue sur Wakhtâane, le fil d'actualité de la "
                        "communauté ! Voici une photo pour tester l'affichage "
                        "des images dans le fil."),
            "medias": [{"url": medias[0]["url"], "ordre": 0,
                        "largeur": medias[0]["largeur"],
                        "hauteur": medias[0]["hauteur"]}] if medias else [],
        })
        donnees = json.loads(corps) if corps.startswith("{") else {}
        etape("publication texte + image (201)",
              donnees.get("ok") and len(donnees.get("donnees", {}).get("post", {}).get("medias", [])) == 1,
              f"status {code}")

        # --- 2c. Publication texte seul -----------------------------------
        code, corps, _ = requete("POST", "/api/posts", {
            "contenu": ("Compte de test : fatou / wakhtaane123 — essayez la "
                        "publication, la suppression et le changement de thème "
                        "clair/sombre."),
        })
        donnees = json.loads(corps) if corps.startswith("{") else {}
        etape("publication texte (201)", donnees.get("ok"), f"status {code}")
    else:
        print("[INFO] données de test déjà présentes (total="
              f"{total_avant}) — semis ignoré")

    # --- 5. Le feed contient les 2 posts ----------------------------------
    code, corps, _ = requete("GET", "/api/posts?page=1&limite=10")
    donnees = json.loads(corps) if corps.startswith("{") else {}
    posts = donnees.get("donnees", {}).get("posts", [])
    # posts[0] = le plus RÉCENT (le post texte, publié en dernier) ;
    # le post AVEC image est donc plus bas dans la liste — on le cherche.
    post_avec_image = next((p for p in posts if len(p.get("medias", [])) == 1), None)
    etape("GET /api/posts → total = 2 (dont 1 post avec image)",
          donnees.get("ok") and donnees.get("donnees", {}).get("total") == 2
          and post_avec_image is not None,
          f"status {code}, total={donnees.get('donnees', {}).get('total')}")

    # --- 6. Pages HTML en mode connecté ------------------------------------
    # Sans suivi de redirection : si le proxy nous renvoie 307 vers
    # /connexion, c'est que le cookie n'a PAS été renvoyé → vrai échec.
    code, corps, _ = requete("GET", "/", suivre=False)
    # React échappe l'apostrophe (Fil d&#x27;actualité) → on cherche les
    # morceaux, pas la chaîne exacte.
    etape("GET / (connecté) = 200 sans redirection, feed rendu",
          code == 200 and "Fil d" in corps and "actualité" in corps,
          f"status {code}")

    code, corps, _ = requete("GET", "/profil/fatou")
    etape("GET /profil/fatou = 200, bandeau Fatou",
          code == 200 and "Fatou" in corps, f"status {code}")

    # --- 7. Déconnexion / re-connexion par pseudo --------------------------
    code, corps, _ = requete("POST", "/api/auth/deconnexion", {})
    etape("déconnexion (200)", code == 200, f"status {code}")

    # Après déconnexion, le cookie est mort → / doit rediriger à nouveau
    code, corps, _ = requete("GET", "/", suivre=False)
    etape("GET / (après déconnexion) redirige vers /connexion",
          code in (307, 302), f"status {code}")

    code, corps, _ = requete("POST", "/api/auth/connexion",
                             {"identifiant": "fatou",
                              "motDePasse": "wakhtaane123"})
    donnees = json.loads(corps) if corps.startswith("{") else {}
    etape("re-connexion par pseudo (200)",
          donnees.get("ok"), f"status {code}")

    code, corps, _ = requete("POST", "/api/auth/connexion",
                             {"identifiant": "fatou",
                              "motDePasse": "mauvais-mot-de-passe"})
    etape("connexion mot de passe FAUX → 401 (anti-énumération)",
          code == 401, f"status {code}")


def bilan():
    print("\n=== BILAN ===")
    nb_ok = sum(1 for _, ok, _ in resultats if ok)
    print(f"{nb_ok}/{len(resultats)} étapes réussies")
    if nb_ok != len(resultats):
        for nom, ok, detail in resultats:
            if not ok:
                print(f"  ÉCHEC : {nom} ({detail})")


if __name__ == "__main__":
    principal()
    bilan()
