
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Utilisateur
 * 
 */
export type Utilisateur = $Result.DefaultSelection<Prisma.$UtilisateurPayload>
/**
 * Model Post
 * 
 */
export type Post = $Result.DefaultSelection<Prisma.$PostPayload>
/**
 * Model Media
 * 
 */
export type Media = $Result.DefaultSelection<Prisma.$MediaPayload>
/**
 * Model Like
 * 
 */
export type Like = $Result.DefaultSelection<Prisma.$LikePayload>
/**
 * Model Commentaire
 * 
 */
export type Commentaire = $Result.DefaultSelection<Prisma.$CommentairePayload>
/**
 * Model Repost
 * 
 */
export type Repost = $Result.DefaultSelection<Prisma.$RepostPayload>
/**
 * Model Abonnement
 * 
 */
export type Abonnement = $Result.DefaultSelection<Prisma.$AbonnementPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Utilisateurs
 * const utilisateurs = await prisma.utilisateur.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Utilisateurs
   * const utilisateurs = await prisma.utilisateur.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.utilisateur`: Exposes CRUD operations for the **Utilisateur** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Utilisateurs
    * const utilisateurs = await prisma.utilisateur.findMany()
    * ```
    */
  get utilisateur(): Prisma.UtilisateurDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.post`: Exposes CRUD operations for the **Post** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Posts
    * const posts = await prisma.post.findMany()
    * ```
    */
  get post(): Prisma.PostDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.media`: Exposes CRUD operations for the **Media** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Media
    * const media = await prisma.media.findMany()
    * ```
    */
  get media(): Prisma.MediaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.like`: Exposes CRUD operations for the **Like** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Likes
    * const likes = await prisma.like.findMany()
    * ```
    */
  get like(): Prisma.LikeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.commentaire`: Exposes CRUD operations for the **Commentaire** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Commentaires
    * const commentaires = await prisma.commentaire.findMany()
    * ```
    */
  get commentaire(): Prisma.CommentaireDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.repost`: Exposes CRUD operations for the **Repost** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reposts
    * const reposts = await prisma.repost.findMany()
    * ```
    */
  get repost(): Prisma.RepostDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.abonnement`: Exposes CRUD operations for the **Abonnement** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Abonnements
    * const abonnements = await prisma.abonnement.findMany()
    * ```
    */
  get abonnement(): Prisma.AbonnementDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.2
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Utilisateur: 'Utilisateur',
    Post: 'Post',
    Media: 'Media',
    Like: 'Like',
    Commentaire: 'Commentaire',
    Repost: 'Repost',
    Abonnement: 'Abonnement'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "utilisateur" | "post" | "media" | "like" | "commentaire" | "repost" | "abonnement"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Utilisateur: {
        payload: Prisma.$UtilisateurPayload<ExtArgs>
        fields: Prisma.UtilisateurFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UtilisateurFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UtilisateurFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          findFirst: {
            args: Prisma.UtilisateurFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UtilisateurFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          findMany: {
            args: Prisma.UtilisateurFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>[]
          }
          create: {
            args: Prisma.UtilisateurCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          createMany: {
            args: Prisma.UtilisateurCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UtilisateurCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>[]
          }
          delete: {
            args: Prisma.UtilisateurDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          update: {
            args: Prisma.UtilisateurUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          deleteMany: {
            args: Prisma.UtilisateurDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UtilisateurUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UtilisateurUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>[]
          }
          upsert: {
            args: Prisma.UtilisateurUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          aggregate: {
            args: Prisma.UtilisateurAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUtilisateur>
          }
          groupBy: {
            args: Prisma.UtilisateurGroupByArgs<ExtArgs>
            result: $Utils.Optional<UtilisateurGroupByOutputType>[]
          }
          count: {
            args: Prisma.UtilisateurCountArgs<ExtArgs>
            result: $Utils.Optional<UtilisateurCountAggregateOutputType> | number
          }
        }
      }
      Post: {
        payload: Prisma.$PostPayload<ExtArgs>
        fields: Prisma.PostFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PostFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PostFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          findFirst: {
            args: Prisma.PostFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PostFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          findMany: {
            args: Prisma.PostFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>[]
          }
          create: {
            args: Prisma.PostCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          createMany: {
            args: Prisma.PostCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PostCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>[]
          }
          delete: {
            args: Prisma.PostDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          update: {
            args: Prisma.PostUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          deleteMany: {
            args: Prisma.PostDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PostUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PostUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>[]
          }
          upsert: {
            args: Prisma.PostUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PostPayload>
          }
          aggregate: {
            args: Prisma.PostAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePost>
          }
          groupBy: {
            args: Prisma.PostGroupByArgs<ExtArgs>
            result: $Utils.Optional<PostGroupByOutputType>[]
          }
          count: {
            args: Prisma.PostCountArgs<ExtArgs>
            result: $Utils.Optional<PostCountAggregateOutputType> | number
          }
        }
      }
      Media: {
        payload: Prisma.$MediaPayload<ExtArgs>
        fields: Prisma.MediaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MediaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MediaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MediaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MediaPayload>
          }
          findFirst: {
            args: Prisma.MediaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MediaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MediaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MediaPayload>
          }
          findMany: {
            args: Prisma.MediaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MediaPayload>[]
          }
          create: {
            args: Prisma.MediaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MediaPayload>
          }
          createMany: {
            args: Prisma.MediaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MediaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MediaPayload>[]
          }
          delete: {
            args: Prisma.MediaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MediaPayload>
          }
          update: {
            args: Prisma.MediaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MediaPayload>
          }
          deleteMany: {
            args: Prisma.MediaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MediaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MediaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MediaPayload>[]
          }
          upsert: {
            args: Prisma.MediaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MediaPayload>
          }
          aggregate: {
            args: Prisma.MediaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMedia>
          }
          groupBy: {
            args: Prisma.MediaGroupByArgs<ExtArgs>
            result: $Utils.Optional<MediaGroupByOutputType>[]
          }
          count: {
            args: Prisma.MediaCountArgs<ExtArgs>
            result: $Utils.Optional<MediaCountAggregateOutputType> | number
          }
        }
      }
      Like: {
        payload: Prisma.$LikePayload<ExtArgs>
        fields: Prisma.LikeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LikeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LikeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikePayload>
          }
          findFirst: {
            args: Prisma.LikeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LikeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikePayload>
          }
          findMany: {
            args: Prisma.LikeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikePayload>[]
          }
          create: {
            args: Prisma.LikeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikePayload>
          }
          createMany: {
            args: Prisma.LikeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LikeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikePayload>[]
          }
          delete: {
            args: Prisma.LikeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikePayload>
          }
          update: {
            args: Prisma.LikeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikePayload>
          }
          deleteMany: {
            args: Prisma.LikeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LikeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LikeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikePayload>[]
          }
          upsert: {
            args: Prisma.LikeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LikePayload>
          }
          aggregate: {
            args: Prisma.LikeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLike>
          }
          groupBy: {
            args: Prisma.LikeGroupByArgs<ExtArgs>
            result: $Utils.Optional<LikeGroupByOutputType>[]
          }
          count: {
            args: Prisma.LikeCountArgs<ExtArgs>
            result: $Utils.Optional<LikeCountAggregateOutputType> | number
          }
        }
      }
      Commentaire: {
        payload: Prisma.$CommentairePayload<ExtArgs>
        fields: Prisma.CommentaireFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CommentaireFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentairePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CommentaireFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentairePayload>
          }
          findFirst: {
            args: Prisma.CommentaireFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentairePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CommentaireFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentairePayload>
          }
          findMany: {
            args: Prisma.CommentaireFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentairePayload>[]
          }
          create: {
            args: Prisma.CommentaireCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentairePayload>
          }
          createMany: {
            args: Prisma.CommentaireCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CommentaireCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentairePayload>[]
          }
          delete: {
            args: Prisma.CommentaireDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentairePayload>
          }
          update: {
            args: Prisma.CommentaireUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentairePayload>
          }
          deleteMany: {
            args: Prisma.CommentaireDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CommentaireUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CommentaireUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentairePayload>[]
          }
          upsert: {
            args: Prisma.CommentaireUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommentairePayload>
          }
          aggregate: {
            args: Prisma.CommentaireAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCommentaire>
          }
          groupBy: {
            args: Prisma.CommentaireGroupByArgs<ExtArgs>
            result: $Utils.Optional<CommentaireGroupByOutputType>[]
          }
          count: {
            args: Prisma.CommentaireCountArgs<ExtArgs>
            result: $Utils.Optional<CommentaireCountAggregateOutputType> | number
          }
        }
      }
      Repost: {
        payload: Prisma.$RepostPayload<ExtArgs>
        fields: Prisma.RepostFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RepostFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepostPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RepostFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepostPayload>
          }
          findFirst: {
            args: Prisma.RepostFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepostPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RepostFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepostPayload>
          }
          findMany: {
            args: Prisma.RepostFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepostPayload>[]
          }
          create: {
            args: Prisma.RepostCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepostPayload>
          }
          createMany: {
            args: Prisma.RepostCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RepostCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepostPayload>[]
          }
          delete: {
            args: Prisma.RepostDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepostPayload>
          }
          update: {
            args: Prisma.RepostUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepostPayload>
          }
          deleteMany: {
            args: Prisma.RepostDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RepostUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RepostUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepostPayload>[]
          }
          upsert: {
            args: Prisma.RepostUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RepostPayload>
          }
          aggregate: {
            args: Prisma.RepostAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRepost>
          }
          groupBy: {
            args: Prisma.RepostGroupByArgs<ExtArgs>
            result: $Utils.Optional<RepostGroupByOutputType>[]
          }
          count: {
            args: Prisma.RepostCountArgs<ExtArgs>
            result: $Utils.Optional<RepostCountAggregateOutputType> | number
          }
        }
      }
      Abonnement: {
        payload: Prisma.$AbonnementPayload<ExtArgs>
        fields: Prisma.AbonnementFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AbonnementFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbonnementPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AbonnementFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbonnementPayload>
          }
          findFirst: {
            args: Prisma.AbonnementFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbonnementPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AbonnementFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbonnementPayload>
          }
          findMany: {
            args: Prisma.AbonnementFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbonnementPayload>[]
          }
          create: {
            args: Prisma.AbonnementCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbonnementPayload>
          }
          createMany: {
            args: Prisma.AbonnementCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AbonnementCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbonnementPayload>[]
          }
          delete: {
            args: Prisma.AbonnementDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbonnementPayload>
          }
          update: {
            args: Prisma.AbonnementUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbonnementPayload>
          }
          deleteMany: {
            args: Prisma.AbonnementDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AbonnementUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AbonnementUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbonnementPayload>[]
          }
          upsert: {
            args: Prisma.AbonnementUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AbonnementPayload>
          }
          aggregate: {
            args: Prisma.AbonnementAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAbonnement>
          }
          groupBy: {
            args: Prisma.AbonnementGroupByArgs<ExtArgs>
            result: $Utils.Optional<AbonnementGroupByOutputType>[]
          }
          count: {
            args: Prisma.AbonnementCountArgs<ExtArgs>
            result: $Utils.Optional<AbonnementCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    utilisateur?: UtilisateurOmit
    post?: PostOmit
    media?: MediaOmit
    like?: LikeOmit
    commentaire?: CommentaireOmit
    repost?: RepostOmit
    abonnement?: AbonnementOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UtilisateurCountOutputType
   */

  export type UtilisateurCountOutputType = {
    posts: number
    likes: number
    commentaires: number
    repartages: number
    abonnements: number
    abonnes: number
  }

  export type UtilisateurCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    posts?: boolean | UtilisateurCountOutputTypeCountPostsArgs
    likes?: boolean | UtilisateurCountOutputTypeCountLikesArgs
    commentaires?: boolean | UtilisateurCountOutputTypeCountCommentairesArgs
    repartages?: boolean | UtilisateurCountOutputTypeCountRepartagesArgs
    abonnements?: boolean | UtilisateurCountOutputTypeCountAbonnementsArgs
    abonnes?: boolean | UtilisateurCountOutputTypeCountAbonnesArgs
  }

  // Custom InputTypes
  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UtilisateurCountOutputType
     */
    select?: UtilisateurCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountPostsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PostWhereInput
  }

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountLikesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LikeWhereInput
  }

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountCommentairesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommentaireWhereInput
  }

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountRepartagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RepostWhereInput
  }

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountAbonnementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AbonnementWhereInput
  }

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountAbonnesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AbonnementWhereInput
  }


  /**
   * Count Type PostCountOutputType
   */

  export type PostCountOutputType = {
    citations: number
    medias: number
    likes: number
    commentaires: number
    repartages: number
  }

  export type PostCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    citations?: boolean | PostCountOutputTypeCountCitationsArgs
    medias?: boolean | PostCountOutputTypeCountMediasArgs
    likes?: boolean | PostCountOutputTypeCountLikesArgs
    commentaires?: boolean | PostCountOutputTypeCountCommentairesArgs
    repartages?: boolean | PostCountOutputTypeCountRepartagesArgs
  }

  // Custom InputTypes
  /**
   * PostCountOutputType without action
   */
  export type PostCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PostCountOutputType
     */
    select?: PostCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PostCountOutputType without action
   */
  export type PostCountOutputTypeCountCitationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PostWhereInput
  }

  /**
   * PostCountOutputType without action
   */
  export type PostCountOutputTypeCountMediasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MediaWhereInput
  }

  /**
   * PostCountOutputType without action
   */
  export type PostCountOutputTypeCountLikesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LikeWhereInput
  }

  /**
   * PostCountOutputType without action
   */
  export type PostCountOutputTypeCountCommentairesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommentaireWhereInput
  }

  /**
   * PostCountOutputType without action
   */
  export type PostCountOutputTypeCountRepartagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RepostWhereInput
  }


  /**
   * Count Type CommentaireCountOutputType
   */

  export type CommentaireCountOutputType = {
    reponses: number
  }

  export type CommentaireCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reponses?: boolean | CommentaireCountOutputTypeCountReponsesArgs
  }

  // Custom InputTypes
  /**
   * CommentaireCountOutputType without action
   */
  export type CommentaireCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommentaireCountOutputType
     */
    select?: CommentaireCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CommentaireCountOutputType without action
   */
  export type CommentaireCountOutputTypeCountReponsesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommentaireWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Utilisateur
   */

  export type AggregateUtilisateur = {
    _count: UtilisateurCountAggregateOutputType | null
    _min: UtilisateurMinAggregateOutputType | null
    _max: UtilisateurMaxAggregateOutputType | null
  }

  export type UtilisateurMinAggregateOutputType = {
    id: string | null
    email: string | null
    pseudo: string | null
    prenoms: string | null
    nom: string | null
    motDePasse: string | null
    imageProfil: string | null
    couleur: string | null
    initiales: string | null
    bio: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UtilisateurMaxAggregateOutputType = {
    id: string | null
    email: string | null
    pseudo: string | null
    prenoms: string | null
    nom: string | null
    motDePasse: string | null
    imageProfil: string | null
    couleur: string | null
    initiales: string | null
    bio: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UtilisateurCountAggregateOutputType = {
    id: number
    email: number
    pseudo: number
    prenoms: number
    nom: number
    motDePasse: number
    imageProfil: number
    couleur: number
    initiales: number
    bio: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UtilisateurMinAggregateInputType = {
    id?: true
    email?: true
    pseudo?: true
    prenoms?: true
    nom?: true
    motDePasse?: true
    imageProfil?: true
    couleur?: true
    initiales?: true
    bio?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UtilisateurMaxAggregateInputType = {
    id?: true
    email?: true
    pseudo?: true
    prenoms?: true
    nom?: true
    motDePasse?: true
    imageProfil?: true
    couleur?: true
    initiales?: true
    bio?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UtilisateurCountAggregateInputType = {
    id?: true
    email?: true
    pseudo?: true
    prenoms?: true
    nom?: true
    motDePasse?: true
    imageProfil?: true
    couleur?: true
    initiales?: true
    bio?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UtilisateurAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Utilisateur to aggregate.
     */
    where?: UtilisateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: UtilisateurOrderByWithRelationInput | UtilisateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UtilisateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Utilisateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Utilisateurs
    **/
    _count?: true | UtilisateurCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UtilisateurMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UtilisateurMaxAggregateInputType
  }

  export type GetUtilisateurAggregateType<T extends UtilisateurAggregateArgs> = {
        [P in keyof T & keyof AggregateUtilisateur]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUtilisateur[P]>
      : GetScalarType<T[P], AggregateUtilisateur[P]>
  }




  export type UtilisateurGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UtilisateurWhereInput
    orderBy?: UtilisateurOrderByWithAggregationInput | UtilisateurOrderByWithAggregationInput[]
    by: UtilisateurScalarFieldEnum[] | UtilisateurScalarFieldEnum
    having?: UtilisateurScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UtilisateurCountAggregateInputType | true
    _min?: UtilisateurMinAggregateInputType
    _max?: UtilisateurMaxAggregateInputType
  }

  export type UtilisateurGroupByOutputType = {
    id: string
    email: string
    pseudo: string
    prenoms: string
    nom: string | null
    motDePasse: string
    imageProfil: string | null
    couleur: string
    initiales: string
    bio: string | null
    createdAt: Date
    updatedAt: Date
    _count: UtilisateurCountAggregateOutputType | null
    _min: UtilisateurMinAggregateOutputType | null
    _max: UtilisateurMaxAggregateOutputType | null
  }

  type GetUtilisateurGroupByPayload<T extends UtilisateurGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UtilisateurGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UtilisateurGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UtilisateurGroupByOutputType[P]>
            : GetScalarType<T[P], UtilisateurGroupByOutputType[P]>
        }
      >
    >


  export type UtilisateurSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    pseudo?: boolean
    prenoms?: boolean
    nom?: boolean
    motDePasse?: boolean
    imageProfil?: boolean
    couleur?: boolean
    initiales?: boolean
    bio?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    posts?: boolean | Utilisateur$postsArgs<ExtArgs>
    likes?: boolean | Utilisateur$likesArgs<ExtArgs>
    commentaires?: boolean | Utilisateur$commentairesArgs<ExtArgs>
    repartages?: boolean | Utilisateur$repartagesArgs<ExtArgs>
    abonnements?: boolean | Utilisateur$abonnementsArgs<ExtArgs>
    abonnes?: boolean | Utilisateur$abonnesArgs<ExtArgs>
    _count?: boolean | UtilisateurCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["utilisateur"]>

  export type UtilisateurSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    pseudo?: boolean
    prenoms?: boolean
    nom?: boolean
    motDePasse?: boolean
    imageProfil?: boolean
    couleur?: boolean
    initiales?: boolean
    bio?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["utilisateur"]>

  export type UtilisateurSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    pseudo?: boolean
    prenoms?: boolean
    nom?: boolean
    motDePasse?: boolean
    imageProfil?: boolean
    couleur?: boolean
    initiales?: boolean
    bio?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["utilisateur"]>

  export type UtilisateurSelectScalar = {
    id?: boolean
    email?: boolean
    pseudo?: boolean
    prenoms?: boolean
    nom?: boolean
    motDePasse?: boolean
    imageProfil?: boolean
    couleur?: boolean
    initiales?: boolean
    bio?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UtilisateurOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "pseudo" | "prenoms" | "nom" | "motDePasse" | "imageProfil" | "couleur" | "initiales" | "bio" | "createdAt" | "updatedAt", ExtArgs["result"]["utilisateur"]>
  export type UtilisateurInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    posts?: boolean | Utilisateur$postsArgs<ExtArgs>
    likes?: boolean | Utilisateur$likesArgs<ExtArgs>
    commentaires?: boolean | Utilisateur$commentairesArgs<ExtArgs>
    repartages?: boolean | Utilisateur$repartagesArgs<ExtArgs>
    abonnements?: boolean | Utilisateur$abonnementsArgs<ExtArgs>
    abonnes?: boolean | Utilisateur$abonnesArgs<ExtArgs>
    _count?: boolean | UtilisateurCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UtilisateurIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UtilisateurIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UtilisateurPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Utilisateur"
    objects: {
      posts: Prisma.$PostPayload<ExtArgs>[]
      likes: Prisma.$LikePayload<ExtArgs>[]
      commentaires: Prisma.$CommentairePayload<ExtArgs>[]
      repartages: Prisma.$RepostPayload<ExtArgs>[]
      abonnements: Prisma.$AbonnementPayload<ExtArgs>[]
      abonnes: Prisma.$AbonnementPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      pseudo: string
      prenoms: string
      nom: string | null
      motDePasse: string
      imageProfil: string | null
      couleur: string
      initiales: string
      bio: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["utilisateur"]>
    composites: {}
  }

  type UtilisateurGetPayload<S extends boolean | null | undefined | UtilisateurDefaultArgs> = $Result.GetResult<Prisma.$UtilisateurPayload, S>

  type UtilisateurCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UtilisateurFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UtilisateurCountAggregateInputType | true
    }

  export interface UtilisateurDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Utilisateur'], meta: { name: 'Utilisateur' } }
    /**
     * Find zero or one Utilisateur that matches the filter.
     * @param {UtilisateurFindUniqueArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UtilisateurFindUniqueArgs>(args: SelectSubset<T, UtilisateurFindUniqueArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Utilisateur that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UtilisateurFindUniqueOrThrowArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UtilisateurFindUniqueOrThrowArgs>(args: SelectSubset<T, UtilisateurFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Utilisateur that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindFirstArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UtilisateurFindFirstArgs>(args?: SelectSubset<T, UtilisateurFindFirstArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Utilisateur that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindFirstOrThrowArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UtilisateurFindFirstOrThrowArgs>(args?: SelectSubset<T, UtilisateurFindFirstOrThrowArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Utilisateurs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Utilisateurs
     * const utilisateurs = await prisma.utilisateur.findMany()
     * 
     * // Get first 10 Utilisateurs
     * const utilisateurs = await prisma.utilisateur.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UtilisateurFindManyArgs>(args?: SelectSubset<T, UtilisateurFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Utilisateur.
     * @param {UtilisateurCreateArgs} args - Arguments to create a Utilisateur.
     * @example
     * // Create one Utilisateur
     * const Utilisateur = await prisma.utilisateur.create({
     *   data: {
     *     // ... data to create a Utilisateur
     *   }
     * })
     * 
     */
    create<T extends UtilisateurCreateArgs>(args: SelectSubset<T, UtilisateurCreateArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Utilisateurs.
     * @param {UtilisateurCreateManyArgs} args - Arguments to create many Utilisateurs.
     * @example
     * // Create many Utilisateurs
     * const utilisateur = await prisma.utilisateur.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UtilisateurCreateManyArgs>(args?: SelectSubset<T, UtilisateurCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Utilisateurs and returns the data saved in the database.
     * @param {UtilisateurCreateManyAndReturnArgs} args - Arguments to create many Utilisateurs.
     * @example
     * // Create many Utilisateurs
     * const utilisateur = await prisma.utilisateur.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Utilisateurs and only return the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UtilisateurCreateManyAndReturnArgs>(args?: SelectSubset<T, UtilisateurCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Utilisateur.
     * @param {UtilisateurDeleteArgs} args - Arguments to delete one Utilisateur.
     * @example
     * // Delete one Utilisateur
     * const Utilisateur = await prisma.utilisateur.delete({
     *   where: {
     *     // ... filter to delete one Utilisateur
     *   }
     * })
     * 
     */
    delete<T extends UtilisateurDeleteArgs>(args: SelectSubset<T, UtilisateurDeleteArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Utilisateur.
     * @param {UtilisateurUpdateArgs} args - Arguments to update one Utilisateur.
     * @example
     * // Update one Utilisateur
     * const utilisateur = await prisma.utilisateur.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UtilisateurUpdateArgs>(args: SelectSubset<T, UtilisateurUpdateArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Utilisateurs.
     * @param {UtilisateurDeleteManyArgs} args - Arguments to filter Utilisateurs to delete.
     * @example
     * // Delete a few Utilisateurs
     * const { count } = await prisma.utilisateur.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UtilisateurDeleteManyArgs>(args?: SelectSubset<T, UtilisateurDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Utilisateurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Utilisateurs
     * const utilisateur = await prisma.utilisateur.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UtilisateurUpdateManyArgs>(args: SelectSubset<T, UtilisateurUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Utilisateurs and returns the data updated in the database.
     * @param {UtilisateurUpdateManyAndReturnArgs} args - Arguments to update many Utilisateurs.
     * @example
     * // Update many Utilisateurs
     * const utilisateur = await prisma.utilisateur.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Utilisateurs and only return the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UtilisateurUpdateManyAndReturnArgs>(args: SelectSubset<T, UtilisateurUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Utilisateur.
     * @param {UtilisateurUpsertArgs} args - Arguments to update or create a Utilisateur.
     * @example
     * // Update or create a Utilisateur
     * const utilisateur = await prisma.utilisateur.upsert({
     *   create: {
     *     // ... data to create a Utilisateur
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Utilisateur we want to update
     *   }
     * })
     */
    upsert<T extends UtilisateurUpsertArgs>(args: SelectSubset<T, UtilisateurUpsertArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Utilisateurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurCountArgs} args - Arguments to filter Utilisateurs to count.
     * @example
     * // Count the number of Utilisateurs
     * const count = await prisma.utilisateur.count({
     *   where: {
     *     // ... the filter for the Utilisateurs we want to count
     *   }
     * })
    **/
    count<T extends UtilisateurCountArgs>(
      args?: Subset<T, UtilisateurCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UtilisateurCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Utilisateur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UtilisateurAggregateArgs>(args: Subset<T, UtilisateurAggregateArgs>): Prisma.PrismaPromise<GetUtilisateurAggregateType<T>>

    /**
     * Group by Utilisateur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UtilisateurGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UtilisateurGroupByArgs['orderBy'] }
        : { orderBy?: UtilisateurGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UtilisateurGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUtilisateurGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Utilisateur model
   */
  readonly fields: UtilisateurFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Utilisateur.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UtilisateurClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    posts<T extends Utilisateur$postsArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$postsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    likes<T extends Utilisateur$likesArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$likesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    commentaires<T extends Utilisateur$commentairesArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$commentairesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    repartages<T extends Utilisateur$repartagesArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$repartagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    abonnements<T extends Utilisateur$abonnementsArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$abonnementsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    abonnes<T extends Utilisateur$abonnesArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$abonnesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Utilisateur model
   */
  interface UtilisateurFieldRefs {
    readonly id: FieldRef<"Utilisateur", 'String'>
    readonly email: FieldRef<"Utilisateur", 'String'>
    readonly pseudo: FieldRef<"Utilisateur", 'String'>
    readonly prenoms: FieldRef<"Utilisateur", 'String'>
    readonly nom: FieldRef<"Utilisateur", 'String'>
    readonly motDePasse: FieldRef<"Utilisateur", 'String'>
    readonly imageProfil: FieldRef<"Utilisateur", 'String'>
    readonly couleur: FieldRef<"Utilisateur", 'String'>
    readonly initiales: FieldRef<"Utilisateur", 'String'>
    readonly bio: FieldRef<"Utilisateur", 'String'>
    readonly createdAt: FieldRef<"Utilisateur", 'DateTime'>
    readonly updatedAt: FieldRef<"Utilisateur", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Utilisateur findUnique
   */
  export type UtilisateurFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateur to fetch.
     */
    where: UtilisateurWhereUniqueInput
  }

  /**
   * Utilisateur findUniqueOrThrow
   */
  export type UtilisateurFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateur to fetch.
     */
    where: UtilisateurWhereUniqueInput
  }

  /**
   * Utilisateur findFirst
   */
  export type UtilisateurFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateur to fetch.
     */
    where?: UtilisateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: UtilisateurOrderByWithRelationInput | UtilisateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Utilisateurs.
     */
    cursor?: UtilisateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Utilisateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Utilisateurs.
     */
    distinct?: UtilisateurScalarFieldEnum | UtilisateurScalarFieldEnum[]
  }

  /**
   * Utilisateur findFirstOrThrow
   */
  export type UtilisateurFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateur to fetch.
     */
    where?: UtilisateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: UtilisateurOrderByWithRelationInput | UtilisateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Utilisateurs.
     */
    cursor?: UtilisateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Utilisateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Utilisateurs.
     */
    distinct?: UtilisateurScalarFieldEnum | UtilisateurScalarFieldEnum[]
  }

  /**
   * Utilisateur findMany
   */
  export type UtilisateurFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateurs to fetch.
     */
    where?: UtilisateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: UtilisateurOrderByWithRelationInput | UtilisateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Utilisateurs.
     */
    cursor?: UtilisateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Utilisateurs.
     */
    skip?: number
    distinct?: UtilisateurScalarFieldEnum | UtilisateurScalarFieldEnum[]
  }

  /**
   * Utilisateur create
   */
  export type UtilisateurCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * The data needed to create a Utilisateur.
     */
    data: XOR<UtilisateurCreateInput, UtilisateurUncheckedCreateInput>
  }

  /**
   * Utilisateur createMany
   */
  export type UtilisateurCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Utilisateurs.
     */
    data: UtilisateurCreateManyInput | UtilisateurCreateManyInput[]
  }

  /**
   * Utilisateur createManyAndReturn
   */
  export type UtilisateurCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * The data used to create many Utilisateurs.
     */
    data: UtilisateurCreateManyInput | UtilisateurCreateManyInput[]
  }

  /**
   * Utilisateur update
   */
  export type UtilisateurUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * The data needed to update a Utilisateur.
     */
    data: XOR<UtilisateurUpdateInput, UtilisateurUncheckedUpdateInput>
    /**
     * Choose, which Utilisateur to update.
     */
    where: UtilisateurWhereUniqueInput
  }

  /**
   * Utilisateur updateMany
   */
  export type UtilisateurUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Utilisateurs.
     */
    data: XOR<UtilisateurUpdateManyMutationInput, UtilisateurUncheckedUpdateManyInput>
    /**
     * Filter which Utilisateurs to update
     */
    where?: UtilisateurWhereInput
    /**
     * Limit how many Utilisateurs to update.
     */
    limit?: number
  }

  /**
   * Utilisateur updateManyAndReturn
   */
  export type UtilisateurUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * The data used to update Utilisateurs.
     */
    data: XOR<UtilisateurUpdateManyMutationInput, UtilisateurUncheckedUpdateManyInput>
    /**
     * Filter which Utilisateurs to update
     */
    where?: UtilisateurWhereInput
    /**
     * Limit how many Utilisateurs to update.
     */
    limit?: number
  }

  /**
   * Utilisateur upsert
   */
  export type UtilisateurUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * The filter to search for the Utilisateur to update in case it exists.
     */
    where: UtilisateurWhereUniqueInput
    /**
     * In case the Utilisateur found by the `where` argument doesn't exist, create a new Utilisateur with this data.
     */
    create: XOR<UtilisateurCreateInput, UtilisateurUncheckedCreateInput>
    /**
     * In case the Utilisateur was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UtilisateurUpdateInput, UtilisateurUncheckedUpdateInput>
  }

  /**
   * Utilisateur delete
   */
  export type UtilisateurDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter which Utilisateur to delete.
     */
    where: UtilisateurWhereUniqueInput
  }

  /**
   * Utilisateur deleteMany
   */
  export type UtilisateurDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Utilisateurs to delete
     */
    where?: UtilisateurWhereInput
    /**
     * Limit how many Utilisateurs to delete.
     */
    limit?: number
  }

  /**
   * Utilisateur.posts
   */
  export type Utilisateur$postsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    where?: PostWhereInput
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    cursor?: PostWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Utilisateur.likes
   */
  export type Utilisateur$likesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeInclude<ExtArgs> | null
    where?: LikeWhereInput
    orderBy?: LikeOrderByWithRelationInput | LikeOrderByWithRelationInput[]
    cursor?: LikeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LikeScalarFieldEnum | LikeScalarFieldEnum[]
  }

  /**
   * Utilisateur.commentaires
   */
  export type Utilisateur$commentairesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    where?: CommentaireWhereInput
    orderBy?: CommentaireOrderByWithRelationInput | CommentaireOrderByWithRelationInput[]
    cursor?: CommentaireWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommentaireScalarFieldEnum | CommentaireScalarFieldEnum[]
  }

  /**
   * Utilisateur.repartages
   */
  export type Utilisateur$repartagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostInclude<ExtArgs> | null
    where?: RepostWhereInput
    orderBy?: RepostOrderByWithRelationInput | RepostOrderByWithRelationInput[]
    cursor?: RepostWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RepostScalarFieldEnum | RepostScalarFieldEnum[]
  }

  /**
   * Utilisateur.abonnements
   */
  export type Utilisateur$abonnementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementInclude<ExtArgs> | null
    where?: AbonnementWhereInput
    orderBy?: AbonnementOrderByWithRelationInput | AbonnementOrderByWithRelationInput[]
    cursor?: AbonnementWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AbonnementScalarFieldEnum | AbonnementScalarFieldEnum[]
  }

  /**
   * Utilisateur.abonnes
   */
  export type Utilisateur$abonnesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementInclude<ExtArgs> | null
    where?: AbonnementWhereInput
    orderBy?: AbonnementOrderByWithRelationInput | AbonnementOrderByWithRelationInput[]
    cursor?: AbonnementWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AbonnementScalarFieldEnum | AbonnementScalarFieldEnum[]
  }

  /**
   * Utilisateur without action
   */
  export type UtilisateurDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
  }


  /**
   * Model Post
   */

  export type AggregatePost = {
    _count: PostCountAggregateOutputType | null
    _min: PostMinAggregateOutputType | null
    _max: PostMaxAggregateOutputType | null
  }

  export type PostMinAggregateOutputType = {
    id: string | null
    auteurId: string | null
    contenu: string | null
    createdAt: Date | null
    updatedAt: Date | null
    citePostId: string | null
  }

  export type PostMaxAggregateOutputType = {
    id: string | null
    auteurId: string | null
    contenu: string | null
    createdAt: Date | null
    updatedAt: Date | null
    citePostId: string | null
  }

  export type PostCountAggregateOutputType = {
    id: number
    auteurId: number
    contenu: number
    createdAt: number
    updatedAt: number
    citePostId: number
    _all: number
  }


  export type PostMinAggregateInputType = {
    id?: true
    auteurId?: true
    contenu?: true
    createdAt?: true
    updatedAt?: true
    citePostId?: true
  }

  export type PostMaxAggregateInputType = {
    id?: true
    auteurId?: true
    contenu?: true
    createdAt?: true
    updatedAt?: true
    citePostId?: true
  }

  export type PostCountAggregateInputType = {
    id?: true
    auteurId?: true
    contenu?: true
    createdAt?: true
    updatedAt?: true
    citePostId?: true
    _all?: true
  }

  export type PostAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Post to aggregate.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Posts
    **/
    _count?: true | PostCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PostMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PostMaxAggregateInputType
  }

  export type GetPostAggregateType<T extends PostAggregateArgs> = {
        [P in keyof T & keyof AggregatePost]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePost[P]>
      : GetScalarType<T[P], AggregatePost[P]>
  }




  export type PostGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PostWhereInput
    orderBy?: PostOrderByWithAggregationInput | PostOrderByWithAggregationInput[]
    by: PostScalarFieldEnum[] | PostScalarFieldEnum
    having?: PostScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PostCountAggregateInputType | true
    _min?: PostMinAggregateInputType
    _max?: PostMaxAggregateInputType
  }

  export type PostGroupByOutputType = {
    id: string
    auteurId: string
    contenu: string
    createdAt: Date
    updatedAt: Date
    citePostId: string | null
    _count: PostCountAggregateOutputType | null
    _min: PostMinAggregateOutputType | null
    _max: PostMaxAggregateOutputType | null
  }

  type GetPostGroupByPayload<T extends PostGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PostGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PostGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PostGroupByOutputType[P]>
            : GetScalarType<T[P], PostGroupByOutputType[P]>
        }
      >
    >


  export type PostSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auteurId?: boolean
    contenu?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    citePostId?: boolean
    auteur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    citePost?: boolean | Post$citePostArgs<ExtArgs>
    citations?: boolean | Post$citationsArgs<ExtArgs>
    medias?: boolean | Post$mediasArgs<ExtArgs>
    likes?: boolean | Post$likesArgs<ExtArgs>
    commentaires?: boolean | Post$commentairesArgs<ExtArgs>
    repartages?: boolean | Post$repartagesArgs<ExtArgs>
    _count?: boolean | PostCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auteurId?: boolean
    contenu?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    citePostId?: boolean
    auteur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    citePost?: boolean | Post$citePostArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    auteurId?: boolean
    contenu?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    citePostId?: boolean
    auteur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    citePost?: boolean | Post$citePostArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectScalar = {
    id?: boolean
    auteurId?: boolean
    contenu?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    citePostId?: boolean
  }

  export type PostOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "auteurId" | "contenu" | "createdAt" | "updatedAt" | "citePostId", ExtArgs["result"]["post"]>
  export type PostInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    auteur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    citePost?: boolean | Post$citePostArgs<ExtArgs>
    citations?: boolean | Post$citationsArgs<ExtArgs>
    medias?: boolean | Post$mediasArgs<ExtArgs>
    likes?: boolean | Post$likesArgs<ExtArgs>
    commentaires?: boolean | Post$commentairesArgs<ExtArgs>
    repartages?: boolean | Post$repartagesArgs<ExtArgs>
    _count?: boolean | PostCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PostIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    auteur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    citePost?: boolean | Post$citePostArgs<ExtArgs>
  }
  export type PostIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    auteur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    citePost?: boolean | Post$citePostArgs<ExtArgs>
  }

  export type $PostPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Post"
    objects: {
      auteur: Prisma.$UtilisateurPayload<ExtArgs>
      citePost: Prisma.$PostPayload<ExtArgs> | null
      citations: Prisma.$PostPayload<ExtArgs>[]
      medias: Prisma.$MediaPayload<ExtArgs>[]
      likes: Prisma.$LikePayload<ExtArgs>[]
      commentaires: Prisma.$CommentairePayload<ExtArgs>[]
      repartages: Prisma.$RepostPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      auteurId: string
      contenu: string
      createdAt: Date
      updatedAt: Date
      citePostId: string | null
    }, ExtArgs["result"]["post"]>
    composites: {}
  }

  type PostGetPayload<S extends boolean | null | undefined | PostDefaultArgs> = $Result.GetResult<Prisma.$PostPayload, S>

  type PostCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PostFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PostCountAggregateInputType | true
    }

  export interface PostDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Post'], meta: { name: 'Post' } }
    /**
     * Find zero or one Post that matches the filter.
     * @param {PostFindUniqueArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PostFindUniqueArgs>(args: SelectSubset<T, PostFindUniqueArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Post that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PostFindUniqueOrThrowArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PostFindUniqueOrThrowArgs>(args: SelectSubset<T, PostFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Post that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostFindFirstArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PostFindFirstArgs>(args?: SelectSubset<T, PostFindFirstArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Post that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostFindFirstOrThrowArgs} args - Arguments to find a Post
     * @example
     * // Get one Post
     * const post = await prisma.post.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PostFindFirstOrThrowArgs>(args?: SelectSubset<T, PostFindFirstOrThrowArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Posts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Posts
     * const posts = await prisma.post.findMany()
     * 
     * // Get first 10 Posts
     * const posts = await prisma.post.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const postWithIdOnly = await prisma.post.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PostFindManyArgs>(args?: SelectSubset<T, PostFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Post.
     * @param {PostCreateArgs} args - Arguments to create a Post.
     * @example
     * // Create one Post
     * const Post = await prisma.post.create({
     *   data: {
     *     // ... data to create a Post
     *   }
     * })
     * 
     */
    create<T extends PostCreateArgs>(args: SelectSubset<T, PostCreateArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Posts.
     * @param {PostCreateManyArgs} args - Arguments to create many Posts.
     * @example
     * // Create many Posts
     * const post = await prisma.post.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PostCreateManyArgs>(args?: SelectSubset<T, PostCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Posts and returns the data saved in the database.
     * @param {PostCreateManyAndReturnArgs} args - Arguments to create many Posts.
     * @example
     * // Create many Posts
     * const post = await prisma.post.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Posts and only return the `id`
     * const postWithIdOnly = await prisma.post.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PostCreateManyAndReturnArgs>(args?: SelectSubset<T, PostCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Post.
     * @param {PostDeleteArgs} args - Arguments to delete one Post.
     * @example
     * // Delete one Post
     * const Post = await prisma.post.delete({
     *   where: {
     *     // ... filter to delete one Post
     *   }
     * })
     * 
     */
    delete<T extends PostDeleteArgs>(args: SelectSubset<T, PostDeleteArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Post.
     * @param {PostUpdateArgs} args - Arguments to update one Post.
     * @example
     * // Update one Post
     * const post = await prisma.post.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PostUpdateArgs>(args: SelectSubset<T, PostUpdateArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Posts.
     * @param {PostDeleteManyArgs} args - Arguments to filter Posts to delete.
     * @example
     * // Delete a few Posts
     * const { count } = await prisma.post.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PostDeleteManyArgs>(args?: SelectSubset<T, PostDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Posts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Posts
     * const post = await prisma.post.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PostUpdateManyArgs>(args: SelectSubset<T, PostUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Posts and returns the data updated in the database.
     * @param {PostUpdateManyAndReturnArgs} args - Arguments to update many Posts.
     * @example
     * // Update many Posts
     * const post = await prisma.post.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Posts and only return the `id`
     * const postWithIdOnly = await prisma.post.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PostUpdateManyAndReturnArgs>(args: SelectSubset<T, PostUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Post.
     * @param {PostUpsertArgs} args - Arguments to update or create a Post.
     * @example
     * // Update or create a Post
     * const post = await prisma.post.upsert({
     *   create: {
     *     // ... data to create a Post
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Post we want to update
     *   }
     * })
     */
    upsert<T extends PostUpsertArgs>(args: SelectSubset<T, PostUpsertArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Posts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostCountArgs} args - Arguments to filter Posts to count.
     * @example
     * // Count the number of Posts
     * const count = await prisma.post.count({
     *   where: {
     *     // ... the filter for the Posts we want to count
     *   }
     * })
    **/
    count<T extends PostCountArgs>(
      args?: Subset<T, PostCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PostCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Post.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PostAggregateArgs>(args: Subset<T, PostAggregateArgs>): Prisma.PrismaPromise<GetPostAggregateType<T>>

    /**
     * Group by Post.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PostGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PostGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PostGroupByArgs['orderBy'] }
        : { orderBy?: PostGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PostGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPostGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Post model
   */
  readonly fields: PostFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Post.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PostClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    auteur<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    citePost<T extends Post$citePostArgs<ExtArgs> = {}>(args?: Subset<T, Post$citePostArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    citations<T extends Post$citationsArgs<ExtArgs> = {}>(args?: Subset<T, Post$citationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    medias<T extends Post$mediasArgs<ExtArgs> = {}>(args?: Subset<T, Post$mediasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MediaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    likes<T extends Post$likesArgs<ExtArgs> = {}>(args?: Subset<T, Post$likesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    commentaires<T extends Post$commentairesArgs<ExtArgs> = {}>(args?: Subset<T, Post$commentairesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    repartages<T extends Post$repartagesArgs<ExtArgs> = {}>(args?: Subset<T, Post$repartagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Post model
   */
  interface PostFieldRefs {
    readonly id: FieldRef<"Post", 'String'>
    readonly auteurId: FieldRef<"Post", 'String'>
    readonly contenu: FieldRef<"Post", 'String'>
    readonly createdAt: FieldRef<"Post", 'DateTime'>
    readonly updatedAt: FieldRef<"Post", 'DateTime'>
    readonly citePostId: FieldRef<"Post", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Post findUnique
   */
  export type PostFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post findUniqueOrThrow
   */
  export type PostFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post findFirst
   */
  export type PostFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Posts.
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Posts.
     */
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post findFirstOrThrow
   */
  export type PostFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Post to fetch.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Posts.
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Posts.
     */
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post findMany
   */
  export type PostFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter, which Posts to fetch.
     */
    where?: PostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Posts to fetch.
     */
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Posts.
     */
    cursor?: PostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Posts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Posts.
     */
    skip?: number
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post create
   */
  export type PostCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * The data needed to create a Post.
     */
    data: XOR<PostCreateInput, PostUncheckedCreateInput>
  }

  /**
   * Post createMany
   */
  export type PostCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Posts.
     */
    data: PostCreateManyInput | PostCreateManyInput[]
  }

  /**
   * Post createManyAndReturn
   */
  export type PostCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * The data used to create many Posts.
     */
    data: PostCreateManyInput | PostCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Post update
   */
  export type PostUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * The data needed to update a Post.
     */
    data: XOR<PostUpdateInput, PostUncheckedUpdateInput>
    /**
     * Choose, which Post to update.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post updateMany
   */
  export type PostUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Posts.
     */
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyInput>
    /**
     * Filter which Posts to update
     */
    where?: PostWhereInput
    /**
     * Limit how many Posts to update.
     */
    limit?: number
  }

  /**
   * Post updateManyAndReturn
   */
  export type PostUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * The data used to update Posts.
     */
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyInput>
    /**
     * Filter which Posts to update
     */
    where?: PostWhereInput
    /**
     * Limit how many Posts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Post upsert
   */
  export type PostUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * The filter to search for the Post to update in case it exists.
     */
    where: PostWhereUniqueInput
    /**
     * In case the Post found by the `where` argument doesn't exist, create a new Post with this data.
     */
    create: XOR<PostCreateInput, PostUncheckedCreateInput>
    /**
     * In case the Post was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PostUpdateInput, PostUncheckedUpdateInput>
  }

  /**
   * Post delete
   */
  export type PostDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    /**
     * Filter which Post to delete.
     */
    where: PostWhereUniqueInput
  }

  /**
   * Post deleteMany
   */
  export type PostDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Posts to delete
     */
    where?: PostWhereInput
    /**
     * Limit how many Posts to delete.
     */
    limit?: number
  }

  /**
   * Post.citePost
   */
  export type Post$citePostArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    where?: PostWhereInput
  }

  /**
   * Post.citations
   */
  export type Post$citationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
    where?: PostWhereInput
    orderBy?: PostOrderByWithRelationInput | PostOrderByWithRelationInput[]
    cursor?: PostWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PostScalarFieldEnum | PostScalarFieldEnum[]
  }

  /**
   * Post.medias
   */
  export type Post$mediasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaInclude<ExtArgs> | null
    where?: MediaWhereInput
    orderBy?: MediaOrderByWithRelationInput | MediaOrderByWithRelationInput[]
    cursor?: MediaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MediaScalarFieldEnum | MediaScalarFieldEnum[]
  }

  /**
   * Post.likes
   */
  export type Post$likesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeInclude<ExtArgs> | null
    where?: LikeWhereInput
    orderBy?: LikeOrderByWithRelationInput | LikeOrderByWithRelationInput[]
    cursor?: LikeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LikeScalarFieldEnum | LikeScalarFieldEnum[]
  }

  /**
   * Post.commentaires
   */
  export type Post$commentairesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    where?: CommentaireWhereInput
    orderBy?: CommentaireOrderByWithRelationInput | CommentaireOrderByWithRelationInput[]
    cursor?: CommentaireWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommentaireScalarFieldEnum | CommentaireScalarFieldEnum[]
  }

  /**
   * Post.repartages
   */
  export type Post$repartagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostInclude<ExtArgs> | null
    where?: RepostWhereInput
    orderBy?: RepostOrderByWithRelationInput | RepostOrderByWithRelationInput[]
    cursor?: RepostWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RepostScalarFieldEnum | RepostScalarFieldEnum[]
  }

  /**
   * Post without action
   */
  export type PostDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Post
     */
    select?: PostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Post
     */
    omit?: PostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PostInclude<ExtArgs> | null
  }


  /**
   * Model Media
   */

  export type AggregateMedia = {
    _count: MediaCountAggregateOutputType | null
    _avg: MediaAvgAggregateOutputType | null
    _sum: MediaSumAggregateOutputType | null
    _min: MediaMinAggregateOutputType | null
    _max: MediaMaxAggregateOutputType | null
  }

  export type MediaAvgAggregateOutputType = {
    ordre: number | null
    largeur: number | null
    hauteur: number | null
  }

  export type MediaSumAggregateOutputType = {
    ordre: number | null
    largeur: number | null
    hauteur: number | null
  }

  export type MediaMinAggregateOutputType = {
    id: string | null
    postId: string | null
    url: string | null
    ordre: number | null
    largeur: number | null
    hauteur: number | null
  }

  export type MediaMaxAggregateOutputType = {
    id: string | null
    postId: string | null
    url: string | null
    ordre: number | null
    largeur: number | null
    hauteur: number | null
  }

  export type MediaCountAggregateOutputType = {
    id: number
    postId: number
    url: number
    ordre: number
    largeur: number
    hauteur: number
    _all: number
  }


  export type MediaAvgAggregateInputType = {
    ordre?: true
    largeur?: true
    hauteur?: true
  }

  export type MediaSumAggregateInputType = {
    ordre?: true
    largeur?: true
    hauteur?: true
  }

  export type MediaMinAggregateInputType = {
    id?: true
    postId?: true
    url?: true
    ordre?: true
    largeur?: true
    hauteur?: true
  }

  export type MediaMaxAggregateInputType = {
    id?: true
    postId?: true
    url?: true
    ordre?: true
    largeur?: true
    hauteur?: true
  }

  export type MediaCountAggregateInputType = {
    id?: true
    postId?: true
    url?: true
    ordre?: true
    largeur?: true
    hauteur?: true
    _all?: true
  }

  export type MediaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Media to aggregate.
     */
    where?: MediaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Media to fetch.
     */
    orderBy?: MediaOrderByWithRelationInput | MediaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MediaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Media from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Media.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Media
    **/
    _count?: true | MediaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MediaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MediaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MediaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MediaMaxAggregateInputType
  }

  export type GetMediaAggregateType<T extends MediaAggregateArgs> = {
        [P in keyof T & keyof AggregateMedia]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMedia[P]>
      : GetScalarType<T[P], AggregateMedia[P]>
  }




  export type MediaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MediaWhereInput
    orderBy?: MediaOrderByWithAggregationInput | MediaOrderByWithAggregationInput[]
    by: MediaScalarFieldEnum[] | MediaScalarFieldEnum
    having?: MediaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MediaCountAggregateInputType | true
    _avg?: MediaAvgAggregateInputType
    _sum?: MediaSumAggregateInputType
    _min?: MediaMinAggregateInputType
    _max?: MediaMaxAggregateInputType
  }

  export type MediaGroupByOutputType = {
    id: string
    postId: string
    url: string
    ordre: number
    largeur: number | null
    hauteur: number | null
    _count: MediaCountAggregateOutputType | null
    _avg: MediaAvgAggregateOutputType | null
    _sum: MediaSumAggregateOutputType | null
    _min: MediaMinAggregateOutputType | null
    _max: MediaMaxAggregateOutputType | null
  }

  type GetMediaGroupByPayload<T extends MediaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MediaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MediaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MediaGroupByOutputType[P]>
            : GetScalarType<T[P], MediaGroupByOutputType[P]>
        }
      >
    >


  export type MediaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    postId?: boolean
    url?: boolean
    ordre?: boolean
    largeur?: boolean
    hauteur?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["media"]>

  export type MediaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    postId?: boolean
    url?: boolean
    ordre?: boolean
    largeur?: boolean
    hauteur?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["media"]>

  export type MediaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    postId?: boolean
    url?: boolean
    ordre?: boolean
    largeur?: boolean
    hauteur?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["media"]>

  export type MediaSelectScalar = {
    id?: boolean
    postId?: boolean
    url?: boolean
    ordre?: boolean
    largeur?: boolean
    hauteur?: boolean
  }

  export type MediaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "postId" | "url" | "ordre" | "largeur" | "hauteur", ExtArgs["result"]["media"]>
  export type MediaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
  }
  export type MediaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
  }
  export type MediaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
  }

  export type $MediaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Media"
    objects: {
      post: Prisma.$PostPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      postId: string
      url: string
      ordre: number
      largeur: number | null
      hauteur: number | null
    }, ExtArgs["result"]["media"]>
    composites: {}
  }

  type MediaGetPayload<S extends boolean | null | undefined | MediaDefaultArgs> = $Result.GetResult<Prisma.$MediaPayload, S>

  type MediaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MediaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MediaCountAggregateInputType | true
    }

  export interface MediaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Media'], meta: { name: 'Media' } }
    /**
     * Find zero or one Media that matches the filter.
     * @param {MediaFindUniqueArgs} args - Arguments to find a Media
     * @example
     * // Get one Media
     * const media = await prisma.media.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MediaFindUniqueArgs>(args: SelectSubset<T, MediaFindUniqueArgs<ExtArgs>>): Prisma__MediaClient<$Result.GetResult<Prisma.$MediaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Media that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MediaFindUniqueOrThrowArgs} args - Arguments to find a Media
     * @example
     * // Get one Media
     * const media = await prisma.media.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MediaFindUniqueOrThrowArgs>(args: SelectSubset<T, MediaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MediaClient<$Result.GetResult<Prisma.$MediaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Media that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaFindFirstArgs} args - Arguments to find a Media
     * @example
     * // Get one Media
     * const media = await prisma.media.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MediaFindFirstArgs>(args?: SelectSubset<T, MediaFindFirstArgs<ExtArgs>>): Prisma__MediaClient<$Result.GetResult<Prisma.$MediaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Media that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaFindFirstOrThrowArgs} args - Arguments to find a Media
     * @example
     * // Get one Media
     * const media = await prisma.media.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MediaFindFirstOrThrowArgs>(args?: SelectSubset<T, MediaFindFirstOrThrowArgs<ExtArgs>>): Prisma__MediaClient<$Result.GetResult<Prisma.$MediaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Media that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Media
     * const media = await prisma.media.findMany()
     * 
     * // Get first 10 Media
     * const media = await prisma.media.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mediaWithIdOnly = await prisma.media.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MediaFindManyArgs>(args?: SelectSubset<T, MediaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MediaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Media.
     * @param {MediaCreateArgs} args - Arguments to create a Media.
     * @example
     * // Create one Media
     * const Media = await prisma.media.create({
     *   data: {
     *     // ... data to create a Media
     *   }
     * })
     * 
     */
    create<T extends MediaCreateArgs>(args: SelectSubset<T, MediaCreateArgs<ExtArgs>>): Prisma__MediaClient<$Result.GetResult<Prisma.$MediaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Media.
     * @param {MediaCreateManyArgs} args - Arguments to create many Media.
     * @example
     * // Create many Media
     * const media = await prisma.media.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MediaCreateManyArgs>(args?: SelectSubset<T, MediaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Media and returns the data saved in the database.
     * @param {MediaCreateManyAndReturnArgs} args - Arguments to create many Media.
     * @example
     * // Create many Media
     * const media = await prisma.media.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Media and only return the `id`
     * const mediaWithIdOnly = await prisma.media.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MediaCreateManyAndReturnArgs>(args?: SelectSubset<T, MediaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MediaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Media.
     * @param {MediaDeleteArgs} args - Arguments to delete one Media.
     * @example
     * // Delete one Media
     * const Media = await prisma.media.delete({
     *   where: {
     *     // ... filter to delete one Media
     *   }
     * })
     * 
     */
    delete<T extends MediaDeleteArgs>(args: SelectSubset<T, MediaDeleteArgs<ExtArgs>>): Prisma__MediaClient<$Result.GetResult<Prisma.$MediaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Media.
     * @param {MediaUpdateArgs} args - Arguments to update one Media.
     * @example
     * // Update one Media
     * const media = await prisma.media.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MediaUpdateArgs>(args: SelectSubset<T, MediaUpdateArgs<ExtArgs>>): Prisma__MediaClient<$Result.GetResult<Prisma.$MediaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Media.
     * @param {MediaDeleteManyArgs} args - Arguments to filter Media to delete.
     * @example
     * // Delete a few Media
     * const { count } = await prisma.media.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MediaDeleteManyArgs>(args?: SelectSubset<T, MediaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Media.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Media
     * const media = await prisma.media.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MediaUpdateManyArgs>(args: SelectSubset<T, MediaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Media and returns the data updated in the database.
     * @param {MediaUpdateManyAndReturnArgs} args - Arguments to update many Media.
     * @example
     * // Update many Media
     * const media = await prisma.media.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Media and only return the `id`
     * const mediaWithIdOnly = await prisma.media.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MediaUpdateManyAndReturnArgs>(args: SelectSubset<T, MediaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MediaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Media.
     * @param {MediaUpsertArgs} args - Arguments to update or create a Media.
     * @example
     * // Update or create a Media
     * const media = await prisma.media.upsert({
     *   create: {
     *     // ... data to create a Media
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Media we want to update
     *   }
     * })
     */
    upsert<T extends MediaUpsertArgs>(args: SelectSubset<T, MediaUpsertArgs<ExtArgs>>): Prisma__MediaClient<$Result.GetResult<Prisma.$MediaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Media.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaCountArgs} args - Arguments to filter Media to count.
     * @example
     * // Count the number of Media
     * const count = await prisma.media.count({
     *   where: {
     *     // ... the filter for the Media we want to count
     *   }
     * })
    **/
    count<T extends MediaCountArgs>(
      args?: Subset<T, MediaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MediaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Media.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MediaAggregateArgs>(args: Subset<T, MediaAggregateArgs>): Prisma.PrismaPromise<GetMediaAggregateType<T>>

    /**
     * Group by Media.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MediaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MediaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MediaGroupByArgs['orderBy'] }
        : { orderBy?: MediaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MediaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMediaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Media model
   */
  readonly fields: MediaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Media.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MediaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    post<T extends PostDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PostDefaultArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Media model
   */
  interface MediaFieldRefs {
    readonly id: FieldRef<"Media", 'String'>
    readonly postId: FieldRef<"Media", 'String'>
    readonly url: FieldRef<"Media", 'String'>
    readonly ordre: FieldRef<"Media", 'Int'>
    readonly largeur: FieldRef<"Media", 'Int'>
    readonly hauteur: FieldRef<"Media", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Media findUnique
   */
  export type MediaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaInclude<ExtArgs> | null
    /**
     * Filter, which Media to fetch.
     */
    where: MediaWhereUniqueInput
  }

  /**
   * Media findUniqueOrThrow
   */
  export type MediaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaInclude<ExtArgs> | null
    /**
     * Filter, which Media to fetch.
     */
    where: MediaWhereUniqueInput
  }

  /**
   * Media findFirst
   */
  export type MediaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaInclude<ExtArgs> | null
    /**
     * Filter, which Media to fetch.
     */
    where?: MediaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Media to fetch.
     */
    orderBy?: MediaOrderByWithRelationInput | MediaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Media.
     */
    cursor?: MediaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Media from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Media.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Media.
     */
    distinct?: MediaScalarFieldEnum | MediaScalarFieldEnum[]
  }

  /**
   * Media findFirstOrThrow
   */
  export type MediaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaInclude<ExtArgs> | null
    /**
     * Filter, which Media to fetch.
     */
    where?: MediaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Media to fetch.
     */
    orderBy?: MediaOrderByWithRelationInput | MediaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Media.
     */
    cursor?: MediaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Media from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Media.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Media.
     */
    distinct?: MediaScalarFieldEnum | MediaScalarFieldEnum[]
  }

  /**
   * Media findMany
   */
  export type MediaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaInclude<ExtArgs> | null
    /**
     * Filter, which Media to fetch.
     */
    where?: MediaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Media to fetch.
     */
    orderBy?: MediaOrderByWithRelationInput | MediaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Media.
     */
    cursor?: MediaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Media from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Media.
     */
    skip?: number
    distinct?: MediaScalarFieldEnum | MediaScalarFieldEnum[]
  }

  /**
   * Media create
   */
  export type MediaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaInclude<ExtArgs> | null
    /**
     * The data needed to create a Media.
     */
    data: XOR<MediaCreateInput, MediaUncheckedCreateInput>
  }

  /**
   * Media createMany
   */
  export type MediaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Media.
     */
    data: MediaCreateManyInput | MediaCreateManyInput[]
  }

  /**
   * Media createManyAndReturn
   */
  export type MediaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * The data used to create many Media.
     */
    data: MediaCreateManyInput | MediaCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Media update
   */
  export type MediaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaInclude<ExtArgs> | null
    /**
     * The data needed to update a Media.
     */
    data: XOR<MediaUpdateInput, MediaUncheckedUpdateInput>
    /**
     * Choose, which Media to update.
     */
    where: MediaWhereUniqueInput
  }

  /**
   * Media updateMany
   */
  export type MediaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Media.
     */
    data: XOR<MediaUpdateManyMutationInput, MediaUncheckedUpdateManyInput>
    /**
     * Filter which Media to update
     */
    where?: MediaWhereInput
    /**
     * Limit how many Media to update.
     */
    limit?: number
  }

  /**
   * Media updateManyAndReturn
   */
  export type MediaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * The data used to update Media.
     */
    data: XOR<MediaUpdateManyMutationInput, MediaUncheckedUpdateManyInput>
    /**
     * Filter which Media to update
     */
    where?: MediaWhereInput
    /**
     * Limit how many Media to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Media upsert
   */
  export type MediaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaInclude<ExtArgs> | null
    /**
     * The filter to search for the Media to update in case it exists.
     */
    where: MediaWhereUniqueInput
    /**
     * In case the Media found by the `where` argument doesn't exist, create a new Media with this data.
     */
    create: XOR<MediaCreateInput, MediaUncheckedCreateInput>
    /**
     * In case the Media was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MediaUpdateInput, MediaUncheckedUpdateInput>
  }

  /**
   * Media delete
   */
  export type MediaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaInclude<ExtArgs> | null
    /**
     * Filter which Media to delete.
     */
    where: MediaWhereUniqueInput
  }

  /**
   * Media deleteMany
   */
  export type MediaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Media to delete
     */
    where?: MediaWhereInput
    /**
     * Limit how many Media to delete.
     */
    limit?: number
  }

  /**
   * Media without action
   */
  export type MediaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Media
     */
    select?: MediaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Media
     */
    omit?: MediaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MediaInclude<ExtArgs> | null
  }


  /**
   * Model Like
   */

  export type AggregateLike = {
    _count: LikeCountAggregateOutputType | null
    _min: LikeMinAggregateOutputType | null
    _max: LikeMaxAggregateOutputType | null
  }

  export type LikeMinAggregateOutputType = {
    postId: string | null
    utilisateurId: string | null
  }

  export type LikeMaxAggregateOutputType = {
    postId: string | null
    utilisateurId: string | null
  }

  export type LikeCountAggregateOutputType = {
    postId: number
    utilisateurId: number
    _all: number
  }


  export type LikeMinAggregateInputType = {
    postId?: true
    utilisateurId?: true
  }

  export type LikeMaxAggregateInputType = {
    postId?: true
    utilisateurId?: true
  }

  export type LikeCountAggregateInputType = {
    postId?: true
    utilisateurId?: true
    _all?: true
  }

  export type LikeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Like to aggregate.
     */
    where?: LikeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Likes to fetch.
     */
    orderBy?: LikeOrderByWithRelationInput | LikeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LikeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Likes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Likes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Likes
    **/
    _count?: true | LikeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LikeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LikeMaxAggregateInputType
  }

  export type GetLikeAggregateType<T extends LikeAggregateArgs> = {
        [P in keyof T & keyof AggregateLike]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLike[P]>
      : GetScalarType<T[P], AggregateLike[P]>
  }




  export type LikeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LikeWhereInput
    orderBy?: LikeOrderByWithAggregationInput | LikeOrderByWithAggregationInput[]
    by: LikeScalarFieldEnum[] | LikeScalarFieldEnum
    having?: LikeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LikeCountAggregateInputType | true
    _min?: LikeMinAggregateInputType
    _max?: LikeMaxAggregateInputType
  }

  export type LikeGroupByOutputType = {
    postId: string
    utilisateurId: string
    _count: LikeCountAggregateOutputType | null
    _min: LikeMinAggregateOutputType | null
    _max: LikeMaxAggregateOutputType | null
  }

  type GetLikeGroupByPayload<T extends LikeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LikeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LikeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LikeGroupByOutputType[P]>
            : GetScalarType<T[P], LikeGroupByOutputType[P]>
        }
      >
    >


  export type LikeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    postId?: boolean
    utilisateurId?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["like"]>

  export type LikeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    postId?: boolean
    utilisateurId?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["like"]>

  export type LikeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    postId?: boolean
    utilisateurId?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["like"]>

  export type LikeSelectScalar = {
    postId?: boolean
    utilisateurId?: boolean
  }

  export type LikeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"postId" | "utilisateurId", ExtArgs["result"]["like"]>
  export type LikeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type LikeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type LikeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }

  export type $LikePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Like"
    objects: {
      post: Prisma.$PostPayload<ExtArgs>
      utilisateur: Prisma.$UtilisateurPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      postId: string
      utilisateurId: string
    }, ExtArgs["result"]["like"]>
    composites: {}
  }

  type LikeGetPayload<S extends boolean | null | undefined | LikeDefaultArgs> = $Result.GetResult<Prisma.$LikePayload, S>

  type LikeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LikeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LikeCountAggregateInputType | true
    }

  export interface LikeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Like'], meta: { name: 'Like' } }
    /**
     * Find zero or one Like that matches the filter.
     * @param {LikeFindUniqueArgs} args - Arguments to find a Like
     * @example
     * // Get one Like
     * const like = await prisma.like.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LikeFindUniqueArgs>(args: SelectSubset<T, LikeFindUniqueArgs<ExtArgs>>): Prisma__LikeClient<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Like that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LikeFindUniqueOrThrowArgs} args - Arguments to find a Like
     * @example
     * // Get one Like
     * const like = await prisma.like.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LikeFindUniqueOrThrowArgs>(args: SelectSubset<T, LikeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LikeClient<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Like that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeFindFirstArgs} args - Arguments to find a Like
     * @example
     * // Get one Like
     * const like = await prisma.like.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LikeFindFirstArgs>(args?: SelectSubset<T, LikeFindFirstArgs<ExtArgs>>): Prisma__LikeClient<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Like that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeFindFirstOrThrowArgs} args - Arguments to find a Like
     * @example
     * // Get one Like
     * const like = await prisma.like.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LikeFindFirstOrThrowArgs>(args?: SelectSubset<T, LikeFindFirstOrThrowArgs<ExtArgs>>): Prisma__LikeClient<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Likes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Likes
     * const likes = await prisma.like.findMany()
     * 
     * // Get first 10 Likes
     * const likes = await prisma.like.findMany({ take: 10 })
     * 
     * // Only select the `postId`
     * const likeWithPostIdOnly = await prisma.like.findMany({ select: { postId: true } })
     * 
     */
    findMany<T extends LikeFindManyArgs>(args?: SelectSubset<T, LikeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Like.
     * @param {LikeCreateArgs} args - Arguments to create a Like.
     * @example
     * // Create one Like
     * const Like = await prisma.like.create({
     *   data: {
     *     // ... data to create a Like
     *   }
     * })
     * 
     */
    create<T extends LikeCreateArgs>(args: SelectSubset<T, LikeCreateArgs<ExtArgs>>): Prisma__LikeClient<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Likes.
     * @param {LikeCreateManyArgs} args - Arguments to create many Likes.
     * @example
     * // Create many Likes
     * const like = await prisma.like.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LikeCreateManyArgs>(args?: SelectSubset<T, LikeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Likes and returns the data saved in the database.
     * @param {LikeCreateManyAndReturnArgs} args - Arguments to create many Likes.
     * @example
     * // Create many Likes
     * const like = await prisma.like.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Likes and only return the `postId`
     * const likeWithPostIdOnly = await prisma.like.createManyAndReturn({
     *   select: { postId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LikeCreateManyAndReturnArgs>(args?: SelectSubset<T, LikeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Like.
     * @param {LikeDeleteArgs} args - Arguments to delete one Like.
     * @example
     * // Delete one Like
     * const Like = await prisma.like.delete({
     *   where: {
     *     // ... filter to delete one Like
     *   }
     * })
     * 
     */
    delete<T extends LikeDeleteArgs>(args: SelectSubset<T, LikeDeleteArgs<ExtArgs>>): Prisma__LikeClient<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Like.
     * @param {LikeUpdateArgs} args - Arguments to update one Like.
     * @example
     * // Update one Like
     * const like = await prisma.like.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LikeUpdateArgs>(args: SelectSubset<T, LikeUpdateArgs<ExtArgs>>): Prisma__LikeClient<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Likes.
     * @param {LikeDeleteManyArgs} args - Arguments to filter Likes to delete.
     * @example
     * // Delete a few Likes
     * const { count } = await prisma.like.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LikeDeleteManyArgs>(args?: SelectSubset<T, LikeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Likes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Likes
     * const like = await prisma.like.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LikeUpdateManyArgs>(args: SelectSubset<T, LikeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Likes and returns the data updated in the database.
     * @param {LikeUpdateManyAndReturnArgs} args - Arguments to update many Likes.
     * @example
     * // Update many Likes
     * const like = await prisma.like.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Likes and only return the `postId`
     * const likeWithPostIdOnly = await prisma.like.updateManyAndReturn({
     *   select: { postId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LikeUpdateManyAndReturnArgs>(args: SelectSubset<T, LikeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Like.
     * @param {LikeUpsertArgs} args - Arguments to update or create a Like.
     * @example
     * // Update or create a Like
     * const like = await prisma.like.upsert({
     *   create: {
     *     // ... data to create a Like
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Like we want to update
     *   }
     * })
     */
    upsert<T extends LikeUpsertArgs>(args: SelectSubset<T, LikeUpsertArgs<ExtArgs>>): Prisma__LikeClient<$Result.GetResult<Prisma.$LikePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Likes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeCountArgs} args - Arguments to filter Likes to count.
     * @example
     * // Count the number of Likes
     * const count = await prisma.like.count({
     *   where: {
     *     // ... the filter for the Likes we want to count
     *   }
     * })
    **/
    count<T extends LikeCountArgs>(
      args?: Subset<T, LikeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LikeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Like.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LikeAggregateArgs>(args: Subset<T, LikeAggregateArgs>): Prisma.PrismaPromise<GetLikeAggregateType<T>>

    /**
     * Group by Like.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LikeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LikeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LikeGroupByArgs['orderBy'] }
        : { orderBy?: LikeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LikeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLikeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Like model
   */
  readonly fields: LikeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Like.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LikeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    post<T extends PostDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PostDefaultArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    utilisateur<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Like model
   */
  interface LikeFieldRefs {
    readonly postId: FieldRef<"Like", 'String'>
    readonly utilisateurId: FieldRef<"Like", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Like findUnique
   */
  export type LikeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeInclude<ExtArgs> | null
    /**
     * Filter, which Like to fetch.
     */
    where: LikeWhereUniqueInput
  }

  /**
   * Like findUniqueOrThrow
   */
  export type LikeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeInclude<ExtArgs> | null
    /**
     * Filter, which Like to fetch.
     */
    where: LikeWhereUniqueInput
  }

  /**
   * Like findFirst
   */
  export type LikeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeInclude<ExtArgs> | null
    /**
     * Filter, which Like to fetch.
     */
    where?: LikeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Likes to fetch.
     */
    orderBy?: LikeOrderByWithRelationInput | LikeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Likes.
     */
    cursor?: LikeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Likes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Likes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Likes.
     */
    distinct?: LikeScalarFieldEnum | LikeScalarFieldEnum[]
  }

  /**
   * Like findFirstOrThrow
   */
  export type LikeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeInclude<ExtArgs> | null
    /**
     * Filter, which Like to fetch.
     */
    where?: LikeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Likes to fetch.
     */
    orderBy?: LikeOrderByWithRelationInput | LikeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Likes.
     */
    cursor?: LikeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Likes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Likes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Likes.
     */
    distinct?: LikeScalarFieldEnum | LikeScalarFieldEnum[]
  }

  /**
   * Like findMany
   */
  export type LikeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeInclude<ExtArgs> | null
    /**
     * Filter, which Likes to fetch.
     */
    where?: LikeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Likes to fetch.
     */
    orderBy?: LikeOrderByWithRelationInput | LikeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Likes.
     */
    cursor?: LikeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Likes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Likes.
     */
    skip?: number
    distinct?: LikeScalarFieldEnum | LikeScalarFieldEnum[]
  }

  /**
   * Like create
   */
  export type LikeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeInclude<ExtArgs> | null
    /**
     * The data needed to create a Like.
     */
    data: XOR<LikeCreateInput, LikeUncheckedCreateInput>
  }

  /**
   * Like createMany
   */
  export type LikeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Likes.
     */
    data: LikeCreateManyInput | LikeCreateManyInput[]
  }

  /**
   * Like createManyAndReturn
   */
  export type LikeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * The data used to create many Likes.
     */
    data: LikeCreateManyInput | LikeCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Like update
   */
  export type LikeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeInclude<ExtArgs> | null
    /**
     * The data needed to update a Like.
     */
    data: XOR<LikeUpdateInput, LikeUncheckedUpdateInput>
    /**
     * Choose, which Like to update.
     */
    where: LikeWhereUniqueInput
  }

  /**
   * Like updateMany
   */
  export type LikeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Likes.
     */
    data: XOR<LikeUpdateManyMutationInput, LikeUncheckedUpdateManyInput>
    /**
     * Filter which Likes to update
     */
    where?: LikeWhereInput
    /**
     * Limit how many Likes to update.
     */
    limit?: number
  }

  /**
   * Like updateManyAndReturn
   */
  export type LikeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * The data used to update Likes.
     */
    data: XOR<LikeUpdateManyMutationInput, LikeUncheckedUpdateManyInput>
    /**
     * Filter which Likes to update
     */
    where?: LikeWhereInput
    /**
     * Limit how many Likes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Like upsert
   */
  export type LikeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeInclude<ExtArgs> | null
    /**
     * The filter to search for the Like to update in case it exists.
     */
    where: LikeWhereUniqueInput
    /**
     * In case the Like found by the `where` argument doesn't exist, create a new Like with this data.
     */
    create: XOR<LikeCreateInput, LikeUncheckedCreateInput>
    /**
     * In case the Like was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LikeUpdateInput, LikeUncheckedUpdateInput>
  }

  /**
   * Like delete
   */
  export type LikeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeInclude<ExtArgs> | null
    /**
     * Filter which Like to delete.
     */
    where: LikeWhereUniqueInput
  }

  /**
   * Like deleteMany
   */
  export type LikeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Likes to delete
     */
    where?: LikeWhereInput
    /**
     * Limit how many Likes to delete.
     */
    limit?: number
  }

  /**
   * Like without action
   */
  export type LikeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Like
     */
    select?: LikeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Like
     */
    omit?: LikeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LikeInclude<ExtArgs> | null
  }


  /**
   * Model Commentaire
   */

  export type AggregateCommentaire = {
    _count: CommentaireCountAggregateOutputType | null
    _min: CommentaireMinAggregateOutputType | null
    _max: CommentaireMaxAggregateOutputType | null
  }

  export type CommentaireMinAggregateOutputType = {
    id: string | null
    contenu: string | null
    postId: string | null
    auteurId: string | null
    repondAId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CommentaireMaxAggregateOutputType = {
    id: string | null
    contenu: string | null
    postId: string | null
    auteurId: string | null
    repondAId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CommentaireCountAggregateOutputType = {
    id: number
    contenu: number
    postId: number
    auteurId: number
    repondAId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CommentaireMinAggregateInputType = {
    id?: true
    contenu?: true
    postId?: true
    auteurId?: true
    repondAId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CommentaireMaxAggregateInputType = {
    id?: true
    contenu?: true
    postId?: true
    auteurId?: true
    repondAId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CommentaireCountAggregateInputType = {
    id?: true
    contenu?: true
    postId?: true
    auteurId?: true
    repondAId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CommentaireAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Commentaire to aggregate.
     */
    where?: CommentaireWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Commentaires to fetch.
     */
    orderBy?: CommentaireOrderByWithRelationInput | CommentaireOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CommentaireWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Commentaires from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Commentaires.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Commentaires
    **/
    _count?: true | CommentaireCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CommentaireMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CommentaireMaxAggregateInputType
  }

  export type GetCommentaireAggregateType<T extends CommentaireAggregateArgs> = {
        [P in keyof T & keyof AggregateCommentaire]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCommentaire[P]>
      : GetScalarType<T[P], AggregateCommentaire[P]>
  }




  export type CommentaireGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommentaireWhereInput
    orderBy?: CommentaireOrderByWithAggregationInput | CommentaireOrderByWithAggregationInput[]
    by: CommentaireScalarFieldEnum[] | CommentaireScalarFieldEnum
    having?: CommentaireScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CommentaireCountAggregateInputType | true
    _min?: CommentaireMinAggregateInputType
    _max?: CommentaireMaxAggregateInputType
  }

  export type CommentaireGroupByOutputType = {
    id: string
    contenu: string
    postId: string
    auteurId: string
    repondAId: string | null
    createdAt: Date
    updatedAt: Date
    _count: CommentaireCountAggregateOutputType | null
    _min: CommentaireMinAggregateOutputType | null
    _max: CommentaireMaxAggregateOutputType | null
  }

  type GetCommentaireGroupByPayload<T extends CommentaireGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CommentaireGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CommentaireGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CommentaireGroupByOutputType[P]>
            : GetScalarType<T[P], CommentaireGroupByOutputType[P]>
        }
      >
    >


  export type CommentaireSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    contenu?: boolean
    postId?: boolean
    auteurId?: boolean
    repondAId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
    auteur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    repondA?: boolean | Commentaire$repondAArgs<ExtArgs>
    reponses?: boolean | Commentaire$reponsesArgs<ExtArgs>
    _count?: boolean | CommentaireCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["commentaire"]>

  export type CommentaireSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    contenu?: boolean
    postId?: boolean
    auteurId?: boolean
    repondAId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
    auteur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    repondA?: boolean | Commentaire$repondAArgs<ExtArgs>
  }, ExtArgs["result"]["commentaire"]>

  export type CommentaireSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    contenu?: boolean
    postId?: boolean
    auteurId?: boolean
    repondAId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
    auteur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    repondA?: boolean | Commentaire$repondAArgs<ExtArgs>
  }, ExtArgs["result"]["commentaire"]>

  export type CommentaireSelectScalar = {
    id?: boolean
    contenu?: boolean
    postId?: boolean
    auteurId?: boolean
    repondAId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CommentaireOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "contenu" | "postId" | "auteurId" | "repondAId" | "createdAt" | "updatedAt", ExtArgs["result"]["commentaire"]>
  export type CommentaireInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
    auteur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    repondA?: boolean | Commentaire$repondAArgs<ExtArgs>
    reponses?: boolean | Commentaire$reponsesArgs<ExtArgs>
    _count?: boolean | CommentaireCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CommentaireIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
    auteur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    repondA?: boolean | Commentaire$repondAArgs<ExtArgs>
  }
  export type CommentaireIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
    auteur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    repondA?: boolean | Commentaire$repondAArgs<ExtArgs>
  }

  export type $CommentairePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Commentaire"
    objects: {
      post: Prisma.$PostPayload<ExtArgs>
      auteur: Prisma.$UtilisateurPayload<ExtArgs>
      repondA: Prisma.$CommentairePayload<ExtArgs> | null
      reponses: Prisma.$CommentairePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      contenu: string
      postId: string
      auteurId: string
      repondAId: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["commentaire"]>
    composites: {}
  }

  type CommentaireGetPayload<S extends boolean | null | undefined | CommentaireDefaultArgs> = $Result.GetResult<Prisma.$CommentairePayload, S>

  type CommentaireCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CommentaireFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CommentaireCountAggregateInputType | true
    }

  export interface CommentaireDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Commentaire'], meta: { name: 'Commentaire' } }
    /**
     * Find zero or one Commentaire that matches the filter.
     * @param {CommentaireFindUniqueArgs} args - Arguments to find a Commentaire
     * @example
     * // Get one Commentaire
     * const commentaire = await prisma.commentaire.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CommentaireFindUniqueArgs>(args: SelectSubset<T, CommentaireFindUniqueArgs<ExtArgs>>): Prisma__CommentaireClient<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Commentaire that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CommentaireFindUniqueOrThrowArgs} args - Arguments to find a Commentaire
     * @example
     * // Get one Commentaire
     * const commentaire = await prisma.commentaire.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CommentaireFindUniqueOrThrowArgs>(args: SelectSubset<T, CommentaireFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CommentaireClient<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Commentaire that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentaireFindFirstArgs} args - Arguments to find a Commentaire
     * @example
     * // Get one Commentaire
     * const commentaire = await prisma.commentaire.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CommentaireFindFirstArgs>(args?: SelectSubset<T, CommentaireFindFirstArgs<ExtArgs>>): Prisma__CommentaireClient<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Commentaire that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentaireFindFirstOrThrowArgs} args - Arguments to find a Commentaire
     * @example
     * // Get one Commentaire
     * const commentaire = await prisma.commentaire.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CommentaireFindFirstOrThrowArgs>(args?: SelectSubset<T, CommentaireFindFirstOrThrowArgs<ExtArgs>>): Prisma__CommentaireClient<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Commentaires that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentaireFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Commentaires
     * const commentaires = await prisma.commentaire.findMany()
     * 
     * // Get first 10 Commentaires
     * const commentaires = await prisma.commentaire.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const commentaireWithIdOnly = await prisma.commentaire.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CommentaireFindManyArgs>(args?: SelectSubset<T, CommentaireFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Commentaire.
     * @param {CommentaireCreateArgs} args - Arguments to create a Commentaire.
     * @example
     * // Create one Commentaire
     * const Commentaire = await prisma.commentaire.create({
     *   data: {
     *     // ... data to create a Commentaire
     *   }
     * })
     * 
     */
    create<T extends CommentaireCreateArgs>(args: SelectSubset<T, CommentaireCreateArgs<ExtArgs>>): Prisma__CommentaireClient<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Commentaires.
     * @param {CommentaireCreateManyArgs} args - Arguments to create many Commentaires.
     * @example
     * // Create many Commentaires
     * const commentaire = await prisma.commentaire.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CommentaireCreateManyArgs>(args?: SelectSubset<T, CommentaireCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Commentaires and returns the data saved in the database.
     * @param {CommentaireCreateManyAndReturnArgs} args - Arguments to create many Commentaires.
     * @example
     * // Create many Commentaires
     * const commentaire = await prisma.commentaire.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Commentaires and only return the `id`
     * const commentaireWithIdOnly = await prisma.commentaire.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CommentaireCreateManyAndReturnArgs>(args?: SelectSubset<T, CommentaireCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Commentaire.
     * @param {CommentaireDeleteArgs} args - Arguments to delete one Commentaire.
     * @example
     * // Delete one Commentaire
     * const Commentaire = await prisma.commentaire.delete({
     *   where: {
     *     // ... filter to delete one Commentaire
     *   }
     * })
     * 
     */
    delete<T extends CommentaireDeleteArgs>(args: SelectSubset<T, CommentaireDeleteArgs<ExtArgs>>): Prisma__CommentaireClient<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Commentaire.
     * @param {CommentaireUpdateArgs} args - Arguments to update one Commentaire.
     * @example
     * // Update one Commentaire
     * const commentaire = await prisma.commentaire.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CommentaireUpdateArgs>(args: SelectSubset<T, CommentaireUpdateArgs<ExtArgs>>): Prisma__CommentaireClient<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Commentaires.
     * @param {CommentaireDeleteManyArgs} args - Arguments to filter Commentaires to delete.
     * @example
     * // Delete a few Commentaires
     * const { count } = await prisma.commentaire.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CommentaireDeleteManyArgs>(args?: SelectSubset<T, CommentaireDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Commentaires.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentaireUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Commentaires
     * const commentaire = await prisma.commentaire.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CommentaireUpdateManyArgs>(args: SelectSubset<T, CommentaireUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Commentaires and returns the data updated in the database.
     * @param {CommentaireUpdateManyAndReturnArgs} args - Arguments to update many Commentaires.
     * @example
     * // Update many Commentaires
     * const commentaire = await prisma.commentaire.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Commentaires and only return the `id`
     * const commentaireWithIdOnly = await prisma.commentaire.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CommentaireUpdateManyAndReturnArgs>(args: SelectSubset<T, CommentaireUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Commentaire.
     * @param {CommentaireUpsertArgs} args - Arguments to update or create a Commentaire.
     * @example
     * // Update or create a Commentaire
     * const commentaire = await prisma.commentaire.upsert({
     *   create: {
     *     // ... data to create a Commentaire
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Commentaire we want to update
     *   }
     * })
     */
    upsert<T extends CommentaireUpsertArgs>(args: SelectSubset<T, CommentaireUpsertArgs<ExtArgs>>): Prisma__CommentaireClient<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Commentaires.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentaireCountArgs} args - Arguments to filter Commentaires to count.
     * @example
     * // Count the number of Commentaires
     * const count = await prisma.commentaire.count({
     *   where: {
     *     // ... the filter for the Commentaires we want to count
     *   }
     * })
    **/
    count<T extends CommentaireCountArgs>(
      args?: Subset<T, CommentaireCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CommentaireCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Commentaire.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentaireAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CommentaireAggregateArgs>(args: Subset<T, CommentaireAggregateArgs>): Prisma.PrismaPromise<GetCommentaireAggregateType<T>>

    /**
     * Group by Commentaire.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentaireGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CommentaireGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CommentaireGroupByArgs['orderBy'] }
        : { orderBy?: CommentaireGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CommentaireGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCommentaireGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Commentaire model
   */
  readonly fields: CommentaireFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Commentaire.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CommentaireClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    post<T extends PostDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PostDefaultArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    auteur<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    repondA<T extends Commentaire$repondAArgs<ExtArgs> = {}>(args?: Subset<T, Commentaire$repondAArgs<ExtArgs>>): Prisma__CommentaireClient<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    reponses<T extends Commentaire$reponsesArgs<ExtArgs> = {}>(args?: Subset<T, Commentaire$reponsesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommentairePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Commentaire model
   */
  interface CommentaireFieldRefs {
    readonly id: FieldRef<"Commentaire", 'String'>
    readonly contenu: FieldRef<"Commentaire", 'String'>
    readonly postId: FieldRef<"Commentaire", 'String'>
    readonly auteurId: FieldRef<"Commentaire", 'String'>
    readonly repondAId: FieldRef<"Commentaire", 'String'>
    readonly createdAt: FieldRef<"Commentaire", 'DateTime'>
    readonly updatedAt: FieldRef<"Commentaire", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Commentaire findUnique
   */
  export type CommentaireFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    /**
     * Filter, which Commentaire to fetch.
     */
    where: CommentaireWhereUniqueInput
  }

  /**
   * Commentaire findUniqueOrThrow
   */
  export type CommentaireFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    /**
     * Filter, which Commentaire to fetch.
     */
    where: CommentaireWhereUniqueInput
  }

  /**
   * Commentaire findFirst
   */
  export type CommentaireFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    /**
     * Filter, which Commentaire to fetch.
     */
    where?: CommentaireWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Commentaires to fetch.
     */
    orderBy?: CommentaireOrderByWithRelationInput | CommentaireOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Commentaires.
     */
    cursor?: CommentaireWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Commentaires from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Commentaires.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Commentaires.
     */
    distinct?: CommentaireScalarFieldEnum | CommentaireScalarFieldEnum[]
  }

  /**
   * Commentaire findFirstOrThrow
   */
  export type CommentaireFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    /**
     * Filter, which Commentaire to fetch.
     */
    where?: CommentaireWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Commentaires to fetch.
     */
    orderBy?: CommentaireOrderByWithRelationInput | CommentaireOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Commentaires.
     */
    cursor?: CommentaireWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Commentaires from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Commentaires.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Commentaires.
     */
    distinct?: CommentaireScalarFieldEnum | CommentaireScalarFieldEnum[]
  }

  /**
   * Commentaire findMany
   */
  export type CommentaireFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    /**
     * Filter, which Commentaires to fetch.
     */
    where?: CommentaireWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Commentaires to fetch.
     */
    orderBy?: CommentaireOrderByWithRelationInput | CommentaireOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Commentaires.
     */
    cursor?: CommentaireWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Commentaires from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Commentaires.
     */
    skip?: number
    distinct?: CommentaireScalarFieldEnum | CommentaireScalarFieldEnum[]
  }

  /**
   * Commentaire create
   */
  export type CommentaireCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    /**
     * The data needed to create a Commentaire.
     */
    data: XOR<CommentaireCreateInput, CommentaireUncheckedCreateInput>
  }

  /**
   * Commentaire createMany
   */
  export type CommentaireCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Commentaires.
     */
    data: CommentaireCreateManyInput | CommentaireCreateManyInput[]
  }

  /**
   * Commentaire createManyAndReturn
   */
  export type CommentaireCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * The data used to create many Commentaires.
     */
    data: CommentaireCreateManyInput | CommentaireCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Commentaire update
   */
  export type CommentaireUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    /**
     * The data needed to update a Commentaire.
     */
    data: XOR<CommentaireUpdateInput, CommentaireUncheckedUpdateInput>
    /**
     * Choose, which Commentaire to update.
     */
    where: CommentaireWhereUniqueInput
  }

  /**
   * Commentaire updateMany
   */
  export type CommentaireUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Commentaires.
     */
    data: XOR<CommentaireUpdateManyMutationInput, CommentaireUncheckedUpdateManyInput>
    /**
     * Filter which Commentaires to update
     */
    where?: CommentaireWhereInput
    /**
     * Limit how many Commentaires to update.
     */
    limit?: number
  }

  /**
   * Commentaire updateManyAndReturn
   */
  export type CommentaireUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * The data used to update Commentaires.
     */
    data: XOR<CommentaireUpdateManyMutationInput, CommentaireUncheckedUpdateManyInput>
    /**
     * Filter which Commentaires to update
     */
    where?: CommentaireWhereInput
    /**
     * Limit how many Commentaires to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Commentaire upsert
   */
  export type CommentaireUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    /**
     * The filter to search for the Commentaire to update in case it exists.
     */
    where: CommentaireWhereUniqueInput
    /**
     * In case the Commentaire found by the `where` argument doesn't exist, create a new Commentaire with this data.
     */
    create: XOR<CommentaireCreateInput, CommentaireUncheckedCreateInput>
    /**
     * In case the Commentaire was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CommentaireUpdateInput, CommentaireUncheckedUpdateInput>
  }

  /**
   * Commentaire delete
   */
  export type CommentaireDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    /**
     * Filter which Commentaire to delete.
     */
    where: CommentaireWhereUniqueInput
  }

  /**
   * Commentaire deleteMany
   */
  export type CommentaireDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Commentaires to delete
     */
    where?: CommentaireWhereInput
    /**
     * Limit how many Commentaires to delete.
     */
    limit?: number
  }

  /**
   * Commentaire.repondA
   */
  export type Commentaire$repondAArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    where?: CommentaireWhereInput
  }

  /**
   * Commentaire.reponses
   */
  export type Commentaire$reponsesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
    where?: CommentaireWhereInput
    orderBy?: CommentaireOrderByWithRelationInput | CommentaireOrderByWithRelationInput[]
    cursor?: CommentaireWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommentaireScalarFieldEnum | CommentaireScalarFieldEnum[]
  }

  /**
   * Commentaire without action
   */
  export type CommentaireDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Commentaire
     */
    select?: CommentaireSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Commentaire
     */
    omit?: CommentaireOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommentaireInclude<ExtArgs> | null
  }


  /**
   * Model Repost
   */

  export type AggregateRepost = {
    _count: RepostCountAggregateOutputType | null
    _min: RepostMinAggregateOutputType | null
    _max: RepostMaxAggregateOutputType | null
  }

  export type RepostMinAggregateOutputType = {
    postId: string | null
    utilisateurId: string | null
    createdAt: Date | null
  }

  export type RepostMaxAggregateOutputType = {
    postId: string | null
    utilisateurId: string | null
    createdAt: Date | null
  }

  export type RepostCountAggregateOutputType = {
    postId: number
    utilisateurId: number
    createdAt: number
    _all: number
  }


  export type RepostMinAggregateInputType = {
    postId?: true
    utilisateurId?: true
    createdAt?: true
  }

  export type RepostMaxAggregateInputType = {
    postId?: true
    utilisateurId?: true
    createdAt?: true
  }

  export type RepostCountAggregateInputType = {
    postId?: true
    utilisateurId?: true
    createdAt?: true
    _all?: true
  }

  export type RepostAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Repost to aggregate.
     */
    where?: RepostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reposts to fetch.
     */
    orderBy?: RepostOrderByWithRelationInput | RepostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RepostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reposts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reposts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Reposts
    **/
    _count?: true | RepostCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RepostMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RepostMaxAggregateInputType
  }

  export type GetRepostAggregateType<T extends RepostAggregateArgs> = {
        [P in keyof T & keyof AggregateRepost]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRepost[P]>
      : GetScalarType<T[P], AggregateRepost[P]>
  }




  export type RepostGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RepostWhereInput
    orderBy?: RepostOrderByWithAggregationInput | RepostOrderByWithAggregationInput[]
    by: RepostScalarFieldEnum[] | RepostScalarFieldEnum
    having?: RepostScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RepostCountAggregateInputType | true
    _min?: RepostMinAggregateInputType
    _max?: RepostMaxAggregateInputType
  }

  export type RepostGroupByOutputType = {
    postId: string
    utilisateurId: string
    createdAt: Date
    _count: RepostCountAggregateOutputType | null
    _min: RepostMinAggregateOutputType | null
    _max: RepostMaxAggregateOutputType | null
  }

  type GetRepostGroupByPayload<T extends RepostGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RepostGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RepostGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RepostGroupByOutputType[P]>
            : GetScalarType<T[P], RepostGroupByOutputType[P]>
        }
      >
    >


  export type RepostSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    postId?: boolean
    utilisateurId?: boolean
    createdAt?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["repost"]>

  export type RepostSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    postId?: boolean
    utilisateurId?: boolean
    createdAt?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["repost"]>

  export type RepostSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    postId?: boolean
    utilisateurId?: boolean
    createdAt?: boolean
    post?: boolean | PostDefaultArgs<ExtArgs>
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["repost"]>

  export type RepostSelectScalar = {
    postId?: boolean
    utilisateurId?: boolean
    createdAt?: boolean
  }

  export type RepostOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"postId" | "utilisateurId" | "createdAt", ExtArgs["result"]["repost"]>
  export type RepostInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type RepostIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type RepostIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | PostDefaultArgs<ExtArgs>
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }

  export type $RepostPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Repost"
    objects: {
      post: Prisma.$PostPayload<ExtArgs>
      utilisateur: Prisma.$UtilisateurPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      postId: string
      utilisateurId: string
      createdAt: Date
    }, ExtArgs["result"]["repost"]>
    composites: {}
  }

  type RepostGetPayload<S extends boolean | null | undefined | RepostDefaultArgs> = $Result.GetResult<Prisma.$RepostPayload, S>

  type RepostCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RepostFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RepostCountAggregateInputType | true
    }

  export interface RepostDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Repost'], meta: { name: 'Repost' } }
    /**
     * Find zero or one Repost that matches the filter.
     * @param {RepostFindUniqueArgs} args - Arguments to find a Repost
     * @example
     * // Get one Repost
     * const repost = await prisma.repost.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RepostFindUniqueArgs>(args: SelectSubset<T, RepostFindUniqueArgs<ExtArgs>>): Prisma__RepostClient<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Repost that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RepostFindUniqueOrThrowArgs} args - Arguments to find a Repost
     * @example
     * // Get one Repost
     * const repost = await prisma.repost.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RepostFindUniqueOrThrowArgs>(args: SelectSubset<T, RepostFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RepostClient<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Repost that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepostFindFirstArgs} args - Arguments to find a Repost
     * @example
     * // Get one Repost
     * const repost = await prisma.repost.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RepostFindFirstArgs>(args?: SelectSubset<T, RepostFindFirstArgs<ExtArgs>>): Prisma__RepostClient<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Repost that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepostFindFirstOrThrowArgs} args - Arguments to find a Repost
     * @example
     * // Get one Repost
     * const repost = await prisma.repost.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RepostFindFirstOrThrowArgs>(args?: SelectSubset<T, RepostFindFirstOrThrowArgs<ExtArgs>>): Prisma__RepostClient<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Reposts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepostFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reposts
     * const reposts = await prisma.repost.findMany()
     * 
     * // Get first 10 Reposts
     * const reposts = await prisma.repost.findMany({ take: 10 })
     * 
     * // Only select the `postId`
     * const repostWithPostIdOnly = await prisma.repost.findMany({ select: { postId: true } })
     * 
     */
    findMany<T extends RepostFindManyArgs>(args?: SelectSubset<T, RepostFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Repost.
     * @param {RepostCreateArgs} args - Arguments to create a Repost.
     * @example
     * // Create one Repost
     * const Repost = await prisma.repost.create({
     *   data: {
     *     // ... data to create a Repost
     *   }
     * })
     * 
     */
    create<T extends RepostCreateArgs>(args: SelectSubset<T, RepostCreateArgs<ExtArgs>>): Prisma__RepostClient<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Reposts.
     * @param {RepostCreateManyArgs} args - Arguments to create many Reposts.
     * @example
     * // Create many Reposts
     * const repost = await prisma.repost.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RepostCreateManyArgs>(args?: SelectSubset<T, RepostCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Reposts and returns the data saved in the database.
     * @param {RepostCreateManyAndReturnArgs} args - Arguments to create many Reposts.
     * @example
     * // Create many Reposts
     * const repost = await prisma.repost.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Reposts and only return the `postId`
     * const repostWithPostIdOnly = await prisma.repost.createManyAndReturn({
     *   select: { postId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RepostCreateManyAndReturnArgs>(args?: SelectSubset<T, RepostCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Repost.
     * @param {RepostDeleteArgs} args - Arguments to delete one Repost.
     * @example
     * // Delete one Repost
     * const Repost = await prisma.repost.delete({
     *   where: {
     *     // ... filter to delete one Repost
     *   }
     * })
     * 
     */
    delete<T extends RepostDeleteArgs>(args: SelectSubset<T, RepostDeleteArgs<ExtArgs>>): Prisma__RepostClient<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Repost.
     * @param {RepostUpdateArgs} args - Arguments to update one Repost.
     * @example
     * // Update one Repost
     * const repost = await prisma.repost.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RepostUpdateArgs>(args: SelectSubset<T, RepostUpdateArgs<ExtArgs>>): Prisma__RepostClient<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Reposts.
     * @param {RepostDeleteManyArgs} args - Arguments to filter Reposts to delete.
     * @example
     * // Delete a few Reposts
     * const { count } = await prisma.repost.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RepostDeleteManyArgs>(args?: SelectSubset<T, RepostDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reposts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepostUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reposts
     * const repost = await prisma.repost.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RepostUpdateManyArgs>(args: SelectSubset<T, RepostUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reposts and returns the data updated in the database.
     * @param {RepostUpdateManyAndReturnArgs} args - Arguments to update many Reposts.
     * @example
     * // Update many Reposts
     * const repost = await prisma.repost.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Reposts and only return the `postId`
     * const repostWithPostIdOnly = await prisma.repost.updateManyAndReturn({
     *   select: { postId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RepostUpdateManyAndReturnArgs>(args: SelectSubset<T, RepostUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Repost.
     * @param {RepostUpsertArgs} args - Arguments to update or create a Repost.
     * @example
     * // Update or create a Repost
     * const repost = await prisma.repost.upsert({
     *   create: {
     *     // ... data to create a Repost
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Repost we want to update
     *   }
     * })
     */
    upsert<T extends RepostUpsertArgs>(args: SelectSubset<T, RepostUpsertArgs<ExtArgs>>): Prisma__RepostClient<$Result.GetResult<Prisma.$RepostPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Reposts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepostCountArgs} args - Arguments to filter Reposts to count.
     * @example
     * // Count the number of Reposts
     * const count = await prisma.repost.count({
     *   where: {
     *     // ... the filter for the Reposts we want to count
     *   }
     * })
    **/
    count<T extends RepostCountArgs>(
      args?: Subset<T, RepostCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RepostCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Repost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepostAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RepostAggregateArgs>(args: Subset<T, RepostAggregateArgs>): Prisma.PrismaPromise<GetRepostAggregateType<T>>

    /**
     * Group by Repost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepostGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RepostGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RepostGroupByArgs['orderBy'] }
        : { orderBy?: RepostGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RepostGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRepostGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Repost model
   */
  readonly fields: RepostFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Repost.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RepostClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    post<T extends PostDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PostDefaultArgs<ExtArgs>>): Prisma__PostClient<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    utilisateur<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Repost model
   */
  interface RepostFieldRefs {
    readonly postId: FieldRef<"Repost", 'String'>
    readonly utilisateurId: FieldRef<"Repost", 'String'>
    readonly createdAt: FieldRef<"Repost", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Repost findUnique
   */
  export type RepostFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostInclude<ExtArgs> | null
    /**
     * Filter, which Repost to fetch.
     */
    where: RepostWhereUniqueInput
  }

  /**
   * Repost findUniqueOrThrow
   */
  export type RepostFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostInclude<ExtArgs> | null
    /**
     * Filter, which Repost to fetch.
     */
    where: RepostWhereUniqueInput
  }

  /**
   * Repost findFirst
   */
  export type RepostFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostInclude<ExtArgs> | null
    /**
     * Filter, which Repost to fetch.
     */
    where?: RepostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reposts to fetch.
     */
    orderBy?: RepostOrderByWithRelationInput | RepostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reposts.
     */
    cursor?: RepostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reposts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reposts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reposts.
     */
    distinct?: RepostScalarFieldEnum | RepostScalarFieldEnum[]
  }

  /**
   * Repost findFirstOrThrow
   */
  export type RepostFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostInclude<ExtArgs> | null
    /**
     * Filter, which Repost to fetch.
     */
    where?: RepostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reposts to fetch.
     */
    orderBy?: RepostOrderByWithRelationInput | RepostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reposts.
     */
    cursor?: RepostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reposts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reposts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reposts.
     */
    distinct?: RepostScalarFieldEnum | RepostScalarFieldEnum[]
  }

  /**
   * Repost findMany
   */
  export type RepostFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostInclude<ExtArgs> | null
    /**
     * Filter, which Reposts to fetch.
     */
    where?: RepostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reposts to fetch.
     */
    orderBy?: RepostOrderByWithRelationInput | RepostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Reposts.
     */
    cursor?: RepostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reposts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reposts.
     */
    skip?: number
    distinct?: RepostScalarFieldEnum | RepostScalarFieldEnum[]
  }

  /**
   * Repost create
   */
  export type RepostCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostInclude<ExtArgs> | null
    /**
     * The data needed to create a Repost.
     */
    data: XOR<RepostCreateInput, RepostUncheckedCreateInput>
  }

  /**
   * Repost createMany
   */
  export type RepostCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Reposts.
     */
    data: RepostCreateManyInput | RepostCreateManyInput[]
  }

  /**
   * Repost createManyAndReturn
   */
  export type RepostCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * The data used to create many Reposts.
     */
    data: RepostCreateManyInput | RepostCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Repost update
   */
  export type RepostUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostInclude<ExtArgs> | null
    /**
     * The data needed to update a Repost.
     */
    data: XOR<RepostUpdateInput, RepostUncheckedUpdateInput>
    /**
     * Choose, which Repost to update.
     */
    where: RepostWhereUniqueInput
  }

  /**
   * Repost updateMany
   */
  export type RepostUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Reposts.
     */
    data: XOR<RepostUpdateManyMutationInput, RepostUncheckedUpdateManyInput>
    /**
     * Filter which Reposts to update
     */
    where?: RepostWhereInput
    /**
     * Limit how many Reposts to update.
     */
    limit?: number
  }

  /**
   * Repost updateManyAndReturn
   */
  export type RepostUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * The data used to update Reposts.
     */
    data: XOR<RepostUpdateManyMutationInput, RepostUncheckedUpdateManyInput>
    /**
     * Filter which Reposts to update
     */
    where?: RepostWhereInput
    /**
     * Limit how many Reposts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Repost upsert
   */
  export type RepostUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostInclude<ExtArgs> | null
    /**
     * The filter to search for the Repost to update in case it exists.
     */
    where: RepostWhereUniqueInput
    /**
     * In case the Repost found by the `where` argument doesn't exist, create a new Repost with this data.
     */
    create: XOR<RepostCreateInput, RepostUncheckedCreateInput>
    /**
     * In case the Repost was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RepostUpdateInput, RepostUncheckedUpdateInput>
  }

  /**
   * Repost delete
   */
  export type RepostDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostInclude<ExtArgs> | null
    /**
     * Filter which Repost to delete.
     */
    where: RepostWhereUniqueInput
  }

  /**
   * Repost deleteMany
   */
  export type RepostDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reposts to delete
     */
    where?: RepostWhereInput
    /**
     * Limit how many Reposts to delete.
     */
    limit?: number
  }

  /**
   * Repost without action
   */
  export type RepostDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Repost
     */
    select?: RepostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Repost
     */
    omit?: RepostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepostInclude<ExtArgs> | null
  }


  /**
   * Model Abonnement
   */

  export type AggregateAbonnement = {
    _count: AbonnementCountAggregateOutputType | null
    _min: AbonnementMinAggregateOutputType | null
    _max: AbonnementMaxAggregateOutputType | null
  }

  export type AbonnementMinAggregateOutputType = {
    abonneId: string | null
    cibleId: string | null
    createdAt: Date | null
  }

  export type AbonnementMaxAggregateOutputType = {
    abonneId: string | null
    cibleId: string | null
    createdAt: Date | null
  }

  export type AbonnementCountAggregateOutputType = {
    abonneId: number
    cibleId: number
    createdAt: number
    _all: number
  }


  export type AbonnementMinAggregateInputType = {
    abonneId?: true
    cibleId?: true
    createdAt?: true
  }

  export type AbonnementMaxAggregateInputType = {
    abonneId?: true
    cibleId?: true
    createdAt?: true
  }

  export type AbonnementCountAggregateInputType = {
    abonneId?: true
    cibleId?: true
    createdAt?: true
    _all?: true
  }

  export type AbonnementAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Abonnement to aggregate.
     */
    where?: AbonnementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Abonnements to fetch.
     */
    orderBy?: AbonnementOrderByWithRelationInput | AbonnementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AbonnementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Abonnements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Abonnements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Abonnements
    **/
    _count?: true | AbonnementCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AbonnementMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AbonnementMaxAggregateInputType
  }

  export type GetAbonnementAggregateType<T extends AbonnementAggregateArgs> = {
        [P in keyof T & keyof AggregateAbonnement]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAbonnement[P]>
      : GetScalarType<T[P], AggregateAbonnement[P]>
  }




  export type AbonnementGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AbonnementWhereInput
    orderBy?: AbonnementOrderByWithAggregationInput | AbonnementOrderByWithAggregationInput[]
    by: AbonnementScalarFieldEnum[] | AbonnementScalarFieldEnum
    having?: AbonnementScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AbonnementCountAggregateInputType | true
    _min?: AbonnementMinAggregateInputType
    _max?: AbonnementMaxAggregateInputType
  }

  export type AbonnementGroupByOutputType = {
    abonneId: string
    cibleId: string
    createdAt: Date
    _count: AbonnementCountAggregateOutputType | null
    _min: AbonnementMinAggregateOutputType | null
    _max: AbonnementMaxAggregateOutputType | null
  }

  type GetAbonnementGroupByPayload<T extends AbonnementGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AbonnementGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AbonnementGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AbonnementGroupByOutputType[P]>
            : GetScalarType<T[P], AbonnementGroupByOutputType[P]>
        }
      >
    >


  export type AbonnementSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    abonneId?: boolean
    cibleId?: boolean
    createdAt?: boolean
    abonne?: boolean | UtilisateurDefaultArgs<ExtArgs>
    cible?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["abonnement"]>

  export type AbonnementSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    abonneId?: boolean
    cibleId?: boolean
    createdAt?: boolean
    abonne?: boolean | UtilisateurDefaultArgs<ExtArgs>
    cible?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["abonnement"]>

  export type AbonnementSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    abonneId?: boolean
    cibleId?: boolean
    createdAt?: boolean
    abonne?: boolean | UtilisateurDefaultArgs<ExtArgs>
    cible?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["abonnement"]>

  export type AbonnementSelectScalar = {
    abonneId?: boolean
    cibleId?: boolean
    createdAt?: boolean
  }

  export type AbonnementOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"abonneId" | "cibleId" | "createdAt", ExtArgs["result"]["abonnement"]>
  export type AbonnementInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    abonne?: boolean | UtilisateurDefaultArgs<ExtArgs>
    cible?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type AbonnementIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    abonne?: boolean | UtilisateurDefaultArgs<ExtArgs>
    cible?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type AbonnementIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    abonne?: boolean | UtilisateurDefaultArgs<ExtArgs>
    cible?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }

  export type $AbonnementPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Abonnement"
    objects: {
      abonne: Prisma.$UtilisateurPayload<ExtArgs>
      cible: Prisma.$UtilisateurPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      abonneId: string
      cibleId: string
      createdAt: Date
    }, ExtArgs["result"]["abonnement"]>
    composites: {}
  }

  type AbonnementGetPayload<S extends boolean | null | undefined | AbonnementDefaultArgs> = $Result.GetResult<Prisma.$AbonnementPayload, S>

  type AbonnementCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AbonnementFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AbonnementCountAggregateInputType | true
    }

  export interface AbonnementDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Abonnement'], meta: { name: 'Abonnement' } }
    /**
     * Find zero or one Abonnement that matches the filter.
     * @param {AbonnementFindUniqueArgs} args - Arguments to find a Abonnement
     * @example
     * // Get one Abonnement
     * const abonnement = await prisma.abonnement.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AbonnementFindUniqueArgs>(args: SelectSubset<T, AbonnementFindUniqueArgs<ExtArgs>>): Prisma__AbonnementClient<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Abonnement that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AbonnementFindUniqueOrThrowArgs} args - Arguments to find a Abonnement
     * @example
     * // Get one Abonnement
     * const abonnement = await prisma.abonnement.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AbonnementFindUniqueOrThrowArgs>(args: SelectSubset<T, AbonnementFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AbonnementClient<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Abonnement that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbonnementFindFirstArgs} args - Arguments to find a Abonnement
     * @example
     * // Get one Abonnement
     * const abonnement = await prisma.abonnement.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AbonnementFindFirstArgs>(args?: SelectSubset<T, AbonnementFindFirstArgs<ExtArgs>>): Prisma__AbonnementClient<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Abonnement that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbonnementFindFirstOrThrowArgs} args - Arguments to find a Abonnement
     * @example
     * // Get one Abonnement
     * const abonnement = await prisma.abonnement.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AbonnementFindFirstOrThrowArgs>(args?: SelectSubset<T, AbonnementFindFirstOrThrowArgs<ExtArgs>>): Prisma__AbonnementClient<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Abonnements that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbonnementFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Abonnements
     * const abonnements = await prisma.abonnement.findMany()
     * 
     * // Get first 10 Abonnements
     * const abonnements = await prisma.abonnement.findMany({ take: 10 })
     * 
     * // Only select the `abonneId`
     * const abonnementWithAbonneIdOnly = await prisma.abonnement.findMany({ select: { abonneId: true } })
     * 
     */
    findMany<T extends AbonnementFindManyArgs>(args?: SelectSubset<T, AbonnementFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Abonnement.
     * @param {AbonnementCreateArgs} args - Arguments to create a Abonnement.
     * @example
     * // Create one Abonnement
     * const Abonnement = await prisma.abonnement.create({
     *   data: {
     *     // ... data to create a Abonnement
     *   }
     * })
     * 
     */
    create<T extends AbonnementCreateArgs>(args: SelectSubset<T, AbonnementCreateArgs<ExtArgs>>): Prisma__AbonnementClient<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Abonnements.
     * @param {AbonnementCreateManyArgs} args - Arguments to create many Abonnements.
     * @example
     * // Create many Abonnements
     * const abonnement = await prisma.abonnement.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AbonnementCreateManyArgs>(args?: SelectSubset<T, AbonnementCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Abonnements and returns the data saved in the database.
     * @param {AbonnementCreateManyAndReturnArgs} args - Arguments to create many Abonnements.
     * @example
     * // Create many Abonnements
     * const abonnement = await prisma.abonnement.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Abonnements and only return the `abonneId`
     * const abonnementWithAbonneIdOnly = await prisma.abonnement.createManyAndReturn({
     *   select: { abonneId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AbonnementCreateManyAndReturnArgs>(args?: SelectSubset<T, AbonnementCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Abonnement.
     * @param {AbonnementDeleteArgs} args - Arguments to delete one Abonnement.
     * @example
     * // Delete one Abonnement
     * const Abonnement = await prisma.abonnement.delete({
     *   where: {
     *     // ... filter to delete one Abonnement
     *   }
     * })
     * 
     */
    delete<T extends AbonnementDeleteArgs>(args: SelectSubset<T, AbonnementDeleteArgs<ExtArgs>>): Prisma__AbonnementClient<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Abonnement.
     * @param {AbonnementUpdateArgs} args - Arguments to update one Abonnement.
     * @example
     * // Update one Abonnement
     * const abonnement = await prisma.abonnement.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AbonnementUpdateArgs>(args: SelectSubset<T, AbonnementUpdateArgs<ExtArgs>>): Prisma__AbonnementClient<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Abonnements.
     * @param {AbonnementDeleteManyArgs} args - Arguments to filter Abonnements to delete.
     * @example
     * // Delete a few Abonnements
     * const { count } = await prisma.abonnement.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AbonnementDeleteManyArgs>(args?: SelectSubset<T, AbonnementDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Abonnements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbonnementUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Abonnements
     * const abonnement = await prisma.abonnement.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AbonnementUpdateManyArgs>(args: SelectSubset<T, AbonnementUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Abonnements and returns the data updated in the database.
     * @param {AbonnementUpdateManyAndReturnArgs} args - Arguments to update many Abonnements.
     * @example
     * // Update many Abonnements
     * const abonnement = await prisma.abonnement.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Abonnements and only return the `abonneId`
     * const abonnementWithAbonneIdOnly = await prisma.abonnement.updateManyAndReturn({
     *   select: { abonneId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AbonnementUpdateManyAndReturnArgs>(args: SelectSubset<T, AbonnementUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Abonnement.
     * @param {AbonnementUpsertArgs} args - Arguments to update or create a Abonnement.
     * @example
     * // Update or create a Abonnement
     * const abonnement = await prisma.abonnement.upsert({
     *   create: {
     *     // ... data to create a Abonnement
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Abonnement we want to update
     *   }
     * })
     */
    upsert<T extends AbonnementUpsertArgs>(args: SelectSubset<T, AbonnementUpsertArgs<ExtArgs>>): Prisma__AbonnementClient<$Result.GetResult<Prisma.$AbonnementPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Abonnements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbonnementCountArgs} args - Arguments to filter Abonnements to count.
     * @example
     * // Count the number of Abonnements
     * const count = await prisma.abonnement.count({
     *   where: {
     *     // ... the filter for the Abonnements we want to count
     *   }
     * })
    **/
    count<T extends AbonnementCountArgs>(
      args?: Subset<T, AbonnementCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AbonnementCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Abonnement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbonnementAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AbonnementAggregateArgs>(args: Subset<T, AbonnementAggregateArgs>): Prisma.PrismaPromise<GetAbonnementAggregateType<T>>

    /**
     * Group by Abonnement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbonnementGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AbonnementGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AbonnementGroupByArgs['orderBy'] }
        : { orderBy?: AbonnementGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AbonnementGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAbonnementGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Abonnement model
   */
  readonly fields: AbonnementFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Abonnement.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AbonnementClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    abonne<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    cible<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Abonnement model
   */
  interface AbonnementFieldRefs {
    readonly abonneId: FieldRef<"Abonnement", 'String'>
    readonly cibleId: FieldRef<"Abonnement", 'String'>
    readonly createdAt: FieldRef<"Abonnement", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Abonnement findUnique
   */
  export type AbonnementFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementInclude<ExtArgs> | null
    /**
     * Filter, which Abonnement to fetch.
     */
    where: AbonnementWhereUniqueInput
  }

  /**
   * Abonnement findUniqueOrThrow
   */
  export type AbonnementFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementInclude<ExtArgs> | null
    /**
     * Filter, which Abonnement to fetch.
     */
    where: AbonnementWhereUniqueInput
  }

  /**
   * Abonnement findFirst
   */
  export type AbonnementFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementInclude<ExtArgs> | null
    /**
     * Filter, which Abonnement to fetch.
     */
    where?: AbonnementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Abonnements to fetch.
     */
    orderBy?: AbonnementOrderByWithRelationInput | AbonnementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Abonnements.
     */
    cursor?: AbonnementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Abonnements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Abonnements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Abonnements.
     */
    distinct?: AbonnementScalarFieldEnum | AbonnementScalarFieldEnum[]
  }

  /**
   * Abonnement findFirstOrThrow
   */
  export type AbonnementFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementInclude<ExtArgs> | null
    /**
     * Filter, which Abonnement to fetch.
     */
    where?: AbonnementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Abonnements to fetch.
     */
    orderBy?: AbonnementOrderByWithRelationInput | AbonnementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Abonnements.
     */
    cursor?: AbonnementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Abonnements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Abonnements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Abonnements.
     */
    distinct?: AbonnementScalarFieldEnum | AbonnementScalarFieldEnum[]
  }

  /**
   * Abonnement findMany
   */
  export type AbonnementFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementInclude<ExtArgs> | null
    /**
     * Filter, which Abonnements to fetch.
     */
    where?: AbonnementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Abonnements to fetch.
     */
    orderBy?: AbonnementOrderByWithRelationInput | AbonnementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Abonnements.
     */
    cursor?: AbonnementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Abonnements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Abonnements.
     */
    skip?: number
    distinct?: AbonnementScalarFieldEnum | AbonnementScalarFieldEnum[]
  }

  /**
   * Abonnement create
   */
  export type AbonnementCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementInclude<ExtArgs> | null
    /**
     * The data needed to create a Abonnement.
     */
    data: XOR<AbonnementCreateInput, AbonnementUncheckedCreateInput>
  }

  /**
   * Abonnement createMany
   */
  export type AbonnementCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Abonnements.
     */
    data: AbonnementCreateManyInput | AbonnementCreateManyInput[]
  }

  /**
   * Abonnement createManyAndReturn
   */
  export type AbonnementCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * The data used to create many Abonnements.
     */
    data: AbonnementCreateManyInput | AbonnementCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Abonnement update
   */
  export type AbonnementUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementInclude<ExtArgs> | null
    /**
     * The data needed to update a Abonnement.
     */
    data: XOR<AbonnementUpdateInput, AbonnementUncheckedUpdateInput>
    /**
     * Choose, which Abonnement to update.
     */
    where: AbonnementWhereUniqueInput
  }

  /**
   * Abonnement updateMany
   */
  export type AbonnementUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Abonnements.
     */
    data: XOR<AbonnementUpdateManyMutationInput, AbonnementUncheckedUpdateManyInput>
    /**
     * Filter which Abonnements to update
     */
    where?: AbonnementWhereInput
    /**
     * Limit how many Abonnements to update.
     */
    limit?: number
  }

  /**
   * Abonnement updateManyAndReturn
   */
  export type AbonnementUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * The data used to update Abonnements.
     */
    data: XOR<AbonnementUpdateManyMutationInput, AbonnementUncheckedUpdateManyInput>
    /**
     * Filter which Abonnements to update
     */
    where?: AbonnementWhereInput
    /**
     * Limit how many Abonnements to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Abonnement upsert
   */
  export type AbonnementUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementInclude<ExtArgs> | null
    /**
     * The filter to search for the Abonnement to update in case it exists.
     */
    where: AbonnementWhereUniqueInput
    /**
     * In case the Abonnement found by the `where` argument doesn't exist, create a new Abonnement with this data.
     */
    create: XOR<AbonnementCreateInput, AbonnementUncheckedCreateInput>
    /**
     * In case the Abonnement was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AbonnementUpdateInput, AbonnementUncheckedUpdateInput>
  }

  /**
   * Abonnement delete
   */
  export type AbonnementDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementInclude<ExtArgs> | null
    /**
     * Filter which Abonnement to delete.
     */
    where: AbonnementWhereUniqueInput
  }

  /**
   * Abonnement deleteMany
   */
  export type AbonnementDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Abonnements to delete
     */
    where?: AbonnementWhereInput
    /**
     * Limit how many Abonnements to delete.
     */
    limit?: number
  }

  /**
   * Abonnement without action
   */
  export type AbonnementDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abonnement
     */
    select?: AbonnementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Abonnement
     */
    omit?: AbonnementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AbonnementInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UtilisateurScalarFieldEnum: {
    id: 'id',
    email: 'email',
    pseudo: 'pseudo',
    prenoms: 'prenoms',
    nom: 'nom',
    motDePasse: 'motDePasse',
    imageProfil: 'imageProfil',
    couleur: 'couleur',
    initiales: 'initiales',
    bio: 'bio',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UtilisateurScalarFieldEnum = (typeof UtilisateurScalarFieldEnum)[keyof typeof UtilisateurScalarFieldEnum]


  export const PostScalarFieldEnum: {
    id: 'id',
    auteurId: 'auteurId',
    contenu: 'contenu',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    citePostId: 'citePostId'
  };

  export type PostScalarFieldEnum = (typeof PostScalarFieldEnum)[keyof typeof PostScalarFieldEnum]


  export const MediaScalarFieldEnum: {
    id: 'id',
    postId: 'postId',
    url: 'url',
    ordre: 'ordre',
    largeur: 'largeur',
    hauteur: 'hauteur'
  };

  export type MediaScalarFieldEnum = (typeof MediaScalarFieldEnum)[keyof typeof MediaScalarFieldEnum]


  export const LikeScalarFieldEnum: {
    postId: 'postId',
    utilisateurId: 'utilisateurId'
  };

  export type LikeScalarFieldEnum = (typeof LikeScalarFieldEnum)[keyof typeof LikeScalarFieldEnum]


  export const CommentaireScalarFieldEnum: {
    id: 'id',
    contenu: 'contenu',
    postId: 'postId',
    auteurId: 'auteurId',
    repondAId: 'repondAId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CommentaireScalarFieldEnum = (typeof CommentaireScalarFieldEnum)[keyof typeof CommentaireScalarFieldEnum]


  export const RepostScalarFieldEnum: {
    postId: 'postId',
    utilisateurId: 'utilisateurId',
    createdAt: 'createdAt'
  };

  export type RepostScalarFieldEnum = (typeof RepostScalarFieldEnum)[keyof typeof RepostScalarFieldEnum]


  export const AbonnementScalarFieldEnum: {
    abonneId: 'abonneId',
    cibleId: 'cibleId',
    createdAt: 'createdAt'
  };

  export type AbonnementScalarFieldEnum = (typeof AbonnementScalarFieldEnum)[keyof typeof AbonnementScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type UtilisateurWhereInput = {
    AND?: UtilisateurWhereInput | UtilisateurWhereInput[]
    OR?: UtilisateurWhereInput[]
    NOT?: UtilisateurWhereInput | UtilisateurWhereInput[]
    id?: StringFilter<"Utilisateur"> | string
    email?: StringFilter<"Utilisateur"> | string
    pseudo?: StringFilter<"Utilisateur"> | string
    prenoms?: StringFilter<"Utilisateur"> | string
    nom?: StringNullableFilter<"Utilisateur"> | string | null
    motDePasse?: StringFilter<"Utilisateur"> | string
    imageProfil?: StringNullableFilter<"Utilisateur"> | string | null
    couleur?: StringFilter<"Utilisateur"> | string
    initiales?: StringFilter<"Utilisateur"> | string
    bio?: StringNullableFilter<"Utilisateur"> | string | null
    createdAt?: DateTimeFilter<"Utilisateur"> | Date | string
    updatedAt?: DateTimeFilter<"Utilisateur"> | Date | string
    posts?: PostListRelationFilter
    likes?: LikeListRelationFilter
    commentaires?: CommentaireListRelationFilter
    repartages?: RepostListRelationFilter
    abonnements?: AbonnementListRelationFilter
    abonnes?: AbonnementListRelationFilter
  }

  export type UtilisateurOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    pseudo?: SortOrder
    prenoms?: SortOrder
    nom?: SortOrderInput | SortOrder
    motDePasse?: SortOrder
    imageProfil?: SortOrderInput | SortOrder
    couleur?: SortOrder
    initiales?: SortOrder
    bio?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    posts?: PostOrderByRelationAggregateInput
    likes?: LikeOrderByRelationAggregateInput
    commentaires?: CommentaireOrderByRelationAggregateInput
    repartages?: RepostOrderByRelationAggregateInput
    abonnements?: AbonnementOrderByRelationAggregateInput
    abonnes?: AbonnementOrderByRelationAggregateInput
  }

  export type UtilisateurWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    pseudo?: string
    AND?: UtilisateurWhereInput | UtilisateurWhereInput[]
    OR?: UtilisateurWhereInput[]
    NOT?: UtilisateurWhereInput | UtilisateurWhereInput[]
    prenoms?: StringFilter<"Utilisateur"> | string
    nom?: StringNullableFilter<"Utilisateur"> | string | null
    motDePasse?: StringFilter<"Utilisateur"> | string
    imageProfil?: StringNullableFilter<"Utilisateur"> | string | null
    couleur?: StringFilter<"Utilisateur"> | string
    initiales?: StringFilter<"Utilisateur"> | string
    bio?: StringNullableFilter<"Utilisateur"> | string | null
    createdAt?: DateTimeFilter<"Utilisateur"> | Date | string
    updatedAt?: DateTimeFilter<"Utilisateur"> | Date | string
    posts?: PostListRelationFilter
    likes?: LikeListRelationFilter
    commentaires?: CommentaireListRelationFilter
    repartages?: RepostListRelationFilter
    abonnements?: AbonnementListRelationFilter
    abonnes?: AbonnementListRelationFilter
  }, "id" | "email" | "pseudo">

  export type UtilisateurOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    pseudo?: SortOrder
    prenoms?: SortOrder
    nom?: SortOrderInput | SortOrder
    motDePasse?: SortOrder
    imageProfil?: SortOrderInput | SortOrder
    couleur?: SortOrder
    initiales?: SortOrder
    bio?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UtilisateurCountOrderByAggregateInput
    _max?: UtilisateurMaxOrderByAggregateInput
    _min?: UtilisateurMinOrderByAggregateInput
  }

  export type UtilisateurScalarWhereWithAggregatesInput = {
    AND?: UtilisateurScalarWhereWithAggregatesInput | UtilisateurScalarWhereWithAggregatesInput[]
    OR?: UtilisateurScalarWhereWithAggregatesInput[]
    NOT?: UtilisateurScalarWhereWithAggregatesInput | UtilisateurScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Utilisateur"> | string
    email?: StringWithAggregatesFilter<"Utilisateur"> | string
    pseudo?: StringWithAggregatesFilter<"Utilisateur"> | string
    prenoms?: StringWithAggregatesFilter<"Utilisateur"> | string
    nom?: StringNullableWithAggregatesFilter<"Utilisateur"> | string | null
    motDePasse?: StringWithAggregatesFilter<"Utilisateur"> | string
    imageProfil?: StringNullableWithAggregatesFilter<"Utilisateur"> | string | null
    couleur?: StringWithAggregatesFilter<"Utilisateur"> | string
    initiales?: StringWithAggregatesFilter<"Utilisateur"> | string
    bio?: StringNullableWithAggregatesFilter<"Utilisateur"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Utilisateur"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Utilisateur"> | Date | string
  }

  export type PostWhereInput = {
    AND?: PostWhereInput | PostWhereInput[]
    OR?: PostWhereInput[]
    NOT?: PostWhereInput | PostWhereInput[]
    id?: StringFilter<"Post"> | string
    auteurId?: StringFilter<"Post"> | string
    contenu?: StringFilter<"Post"> | string
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    citePostId?: StringNullableFilter<"Post"> | string | null
    auteur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
    citePost?: XOR<PostNullableScalarRelationFilter, PostWhereInput> | null
    citations?: PostListRelationFilter
    medias?: MediaListRelationFilter
    likes?: LikeListRelationFilter
    commentaires?: CommentaireListRelationFilter
    repartages?: RepostListRelationFilter
  }

  export type PostOrderByWithRelationInput = {
    id?: SortOrder
    auteurId?: SortOrder
    contenu?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    citePostId?: SortOrderInput | SortOrder
    auteur?: UtilisateurOrderByWithRelationInput
    citePost?: PostOrderByWithRelationInput
    citations?: PostOrderByRelationAggregateInput
    medias?: MediaOrderByRelationAggregateInput
    likes?: LikeOrderByRelationAggregateInput
    commentaires?: CommentaireOrderByRelationAggregateInput
    repartages?: RepostOrderByRelationAggregateInput
  }

  export type PostWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PostWhereInput | PostWhereInput[]
    OR?: PostWhereInput[]
    NOT?: PostWhereInput | PostWhereInput[]
    auteurId?: StringFilter<"Post"> | string
    contenu?: StringFilter<"Post"> | string
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    citePostId?: StringNullableFilter<"Post"> | string | null
    auteur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
    citePost?: XOR<PostNullableScalarRelationFilter, PostWhereInput> | null
    citations?: PostListRelationFilter
    medias?: MediaListRelationFilter
    likes?: LikeListRelationFilter
    commentaires?: CommentaireListRelationFilter
    repartages?: RepostListRelationFilter
  }, "id">

  export type PostOrderByWithAggregationInput = {
    id?: SortOrder
    auteurId?: SortOrder
    contenu?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    citePostId?: SortOrderInput | SortOrder
    _count?: PostCountOrderByAggregateInput
    _max?: PostMaxOrderByAggregateInput
    _min?: PostMinOrderByAggregateInput
  }

  export type PostScalarWhereWithAggregatesInput = {
    AND?: PostScalarWhereWithAggregatesInput | PostScalarWhereWithAggregatesInput[]
    OR?: PostScalarWhereWithAggregatesInput[]
    NOT?: PostScalarWhereWithAggregatesInput | PostScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Post"> | string
    auteurId?: StringWithAggregatesFilter<"Post"> | string
    contenu?: StringWithAggregatesFilter<"Post"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Post"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Post"> | Date | string
    citePostId?: StringNullableWithAggregatesFilter<"Post"> | string | null
  }

  export type MediaWhereInput = {
    AND?: MediaWhereInput | MediaWhereInput[]
    OR?: MediaWhereInput[]
    NOT?: MediaWhereInput | MediaWhereInput[]
    id?: StringFilter<"Media"> | string
    postId?: StringFilter<"Media"> | string
    url?: StringFilter<"Media"> | string
    ordre?: IntFilter<"Media"> | number
    largeur?: IntNullableFilter<"Media"> | number | null
    hauteur?: IntNullableFilter<"Media"> | number | null
    post?: XOR<PostScalarRelationFilter, PostWhereInput>
  }

  export type MediaOrderByWithRelationInput = {
    id?: SortOrder
    postId?: SortOrder
    url?: SortOrder
    ordre?: SortOrder
    largeur?: SortOrderInput | SortOrder
    hauteur?: SortOrderInput | SortOrder
    post?: PostOrderByWithRelationInput
  }

  export type MediaWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MediaWhereInput | MediaWhereInput[]
    OR?: MediaWhereInput[]
    NOT?: MediaWhereInput | MediaWhereInput[]
    postId?: StringFilter<"Media"> | string
    url?: StringFilter<"Media"> | string
    ordre?: IntFilter<"Media"> | number
    largeur?: IntNullableFilter<"Media"> | number | null
    hauteur?: IntNullableFilter<"Media"> | number | null
    post?: XOR<PostScalarRelationFilter, PostWhereInput>
  }, "id">

  export type MediaOrderByWithAggregationInput = {
    id?: SortOrder
    postId?: SortOrder
    url?: SortOrder
    ordre?: SortOrder
    largeur?: SortOrderInput | SortOrder
    hauteur?: SortOrderInput | SortOrder
    _count?: MediaCountOrderByAggregateInput
    _avg?: MediaAvgOrderByAggregateInput
    _max?: MediaMaxOrderByAggregateInput
    _min?: MediaMinOrderByAggregateInput
    _sum?: MediaSumOrderByAggregateInput
  }

  export type MediaScalarWhereWithAggregatesInput = {
    AND?: MediaScalarWhereWithAggregatesInput | MediaScalarWhereWithAggregatesInput[]
    OR?: MediaScalarWhereWithAggregatesInput[]
    NOT?: MediaScalarWhereWithAggregatesInput | MediaScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Media"> | string
    postId?: StringWithAggregatesFilter<"Media"> | string
    url?: StringWithAggregatesFilter<"Media"> | string
    ordre?: IntWithAggregatesFilter<"Media"> | number
    largeur?: IntNullableWithAggregatesFilter<"Media"> | number | null
    hauteur?: IntNullableWithAggregatesFilter<"Media"> | number | null
  }

  export type LikeWhereInput = {
    AND?: LikeWhereInput | LikeWhereInput[]
    OR?: LikeWhereInput[]
    NOT?: LikeWhereInput | LikeWhereInput[]
    postId?: StringFilter<"Like"> | string
    utilisateurId?: StringFilter<"Like"> | string
    post?: XOR<PostScalarRelationFilter, PostWhereInput>
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }

  export type LikeOrderByWithRelationInput = {
    postId?: SortOrder
    utilisateurId?: SortOrder
    post?: PostOrderByWithRelationInput
    utilisateur?: UtilisateurOrderByWithRelationInput
  }

  export type LikeWhereUniqueInput = Prisma.AtLeast<{
    postId_utilisateurId?: LikePostIdUtilisateurIdCompoundUniqueInput
    AND?: LikeWhereInput | LikeWhereInput[]
    OR?: LikeWhereInput[]
    NOT?: LikeWhereInput | LikeWhereInput[]
    postId?: StringFilter<"Like"> | string
    utilisateurId?: StringFilter<"Like"> | string
    post?: XOR<PostScalarRelationFilter, PostWhereInput>
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }, "postId_utilisateurId">

  export type LikeOrderByWithAggregationInput = {
    postId?: SortOrder
    utilisateurId?: SortOrder
    _count?: LikeCountOrderByAggregateInput
    _max?: LikeMaxOrderByAggregateInput
    _min?: LikeMinOrderByAggregateInput
  }

  export type LikeScalarWhereWithAggregatesInput = {
    AND?: LikeScalarWhereWithAggregatesInput | LikeScalarWhereWithAggregatesInput[]
    OR?: LikeScalarWhereWithAggregatesInput[]
    NOT?: LikeScalarWhereWithAggregatesInput | LikeScalarWhereWithAggregatesInput[]
    postId?: StringWithAggregatesFilter<"Like"> | string
    utilisateurId?: StringWithAggregatesFilter<"Like"> | string
  }

  export type CommentaireWhereInput = {
    AND?: CommentaireWhereInput | CommentaireWhereInput[]
    OR?: CommentaireWhereInput[]
    NOT?: CommentaireWhereInput | CommentaireWhereInput[]
    id?: StringFilter<"Commentaire"> | string
    contenu?: StringFilter<"Commentaire"> | string
    postId?: StringFilter<"Commentaire"> | string
    auteurId?: StringFilter<"Commentaire"> | string
    repondAId?: StringNullableFilter<"Commentaire"> | string | null
    createdAt?: DateTimeFilter<"Commentaire"> | Date | string
    updatedAt?: DateTimeFilter<"Commentaire"> | Date | string
    post?: XOR<PostScalarRelationFilter, PostWhereInput>
    auteur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
    repondA?: XOR<CommentaireNullableScalarRelationFilter, CommentaireWhereInput> | null
    reponses?: CommentaireListRelationFilter
  }

  export type CommentaireOrderByWithRelationInput = {
    id?: SortOrder
    contenu?: SortOrder
    postId?: SortOrder
    auteurId?: SortOrder
    repondAId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    post?: PostOrderByWithRelationInput
    auteur?: UtilisateurOrderByWithRelationInput
    repondA?: CommentaireOrderByWithRelationInput
    reponses?: CommentaireOrderByRelationAggregateInput
  }

  export type CommentaireWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CommentaireWhereInput | CommentaireWhereInput[]
    OR?: CommentaireWhereInput[]
    NOT?: CommentaireWhereInput | CommentaireWhereInput[]
    contenu?: StringFilter<"Commentaire"> | string
    postId?: StringFilter<"Commentaire"> | string
    auteurId?: StringFilter<"Commentaire"> | string
    repondAId?: StringNullableFilter<"Commentaire"> | string | null
    createdAt?: DateTimeFilter<"Commentaire"> | Date | string
    updatedAt?: DateTimeFilter<"Commentaire"> | Date | string
    post?: XOR<PostScalarRelationFilter, PostWhereInput>
    auteur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
    repondA?: XOR<CommentaireNullableScalarRelationFilter, CommentaireWhereInput> | null
    reponses?: CommentaireListRelationFilter
  }, "id">

  export type CommentaireOrderByWithAggregationInput = {
    id?: SortOrder
    contenu?: SortOrder
    postId?: SortOrder
    auteurId?: SortOrder
    repondAId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CommentaireCountOrderByAggregateInput
    _max?: CommentaireMaxOrderByAggregateInput
    _min?: CommentaireMinOrderByAggregateInput
  }

  export type CommentaireScalarWhereWithAggregatesInput = {
    AND?: CommentaireScalarWhereWithAggregatesInput | CommentaireScalarWhereWithAggregatesInput[]
    OR?: CommentaireScalarWhereWithAggregatesInput[]
    NOT?: CommentaireScalarWhereWithAggregatesInput | CommentaireScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Commentaire"> | string
    contenu?: StringWithAggregatesFilter<"Commentaire"> | string
    postId?: StringWithAggregatesFilter<"Commentaire"> | string
    auteurId?: StringWithAggregatesFilter<"Commentaire"> | string
    repondAId?: StringNullableWithAggregatesFilter<"Commentaire"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Commentaire"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Commentaire"> | Date | string
  }

  export type RepostWhereInput = {
    AND?: RepostWhereInput | RepostWhereInput[]
    OR?: RepostWhereInput[]
    NOT?: RepostWhereInput | RepostWhereInput[]
    postId?: StringFilter<"Repost"> | string
    utilisateurId?: StringFilter<"Repost"> | string
    createdAt?: DateTimeFilter<"Repost"> | Date | string
    post?: XOR<PostScalarRelationFilter, PostWhereInput>
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }

  export type RepostOrderByWithRelationInput = {
    postId?: SortOrder
    utilisateurId?: SortOrder
    createdAt?: SortOrder
    post?: PostOrderByWithRelationInput
    utilisateur?: UtilisateurOrderByWithRelationInput
  }

  export type RepostWhereUniqueInput = Prisma.AtLeast<{
    postId_utilisateurId?: RepostPostIdUtilisateurIdCompoundUniqueInput
    AND?: RepostWhereInput | RepostWhereInput[]
    OR?: RepostWhereInput[]
    NOT?: RepostWhereInput | RepostWhereInput[]
    postId?: StringFilter<"Repost"> | string
    utilisateurId?: StringFilter<"Repost"> | string
    createdAt?: DateTimeFilter<"Repost"> | Date | string
    post?: XOR<PostScalarRelationFilter, PostWhereInput>
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }, "postId_utilisateurId">

  export type RepostOrderByWithAggregationInput = {
    postId?: SortOrder
    utilisateurId?: SortOrder
    createdAt?: SortOrder
    _count?: RepostCountOrderByAggregateInput
    _max?: RepostMaxOrderByAggregateInput
    _min?: RepostMinOrderByAggregateInput
  }

  export type RepostScalarWhereWithAggregatesInput = {
    AND?: RepostScalarWhereWithAggregatesInput | RepostScalarWhereWithAggregatesInput[]
    OR?: RepostScalarWhereWithAggregatesInput[]
    NOT?: RepostScalarWhereWithAggregatesInput | RepostScalarWhereWithAggregatesInput[]
    postId?: StringWithAggregatesFilter<"Repost"> | string
    utilisateurId?: StringWithAggregatesFilter<"Repost"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Repost"> | Date | string
  }

  export type AbonnementWhereInput = {
    AND?: AbonnementWhereInput | AbonnementWhereInput[]
    OR?: AbonnementWhereInput[]
    NOT?: AbonnementWhereInput | AbonnementWhereInput[]
    abonneId?: StringFilter<"Abonnement"> | string
    cibleId?: StringFilter<"Abonnement"> | string
    createdAt?: DateTimeFilter<"Abonnement"> | Date | string
    abonne?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
    cible?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }

  export type AbonnementOrderByWithRelationInput = {
    abonneId?: SortOrder
    cibleId?: SortOrder
    createdAt?: SortOrder
    abonne?: UtilisateurOrderByWithRelationInput
    cible?: UtilisateurOrderByWithRelationInput
  }

  export type AbonnementWhereUniqueInput = Prisma.AtLeast<{
    abonneId_cibleId?: AbonnementAbonneIdCibleIdCompoundUniqueInput
    AND?: AbonnementWhereInput | AbonnementWhereInput[]
    OR?: AbonnementWhereInput[]
    NOT?: AbonnementWhereInput | AbonnementWhereInput[]
    abonneId?: StringFilter<"Abonnement"> | string
    cibleId?: StringFilter<"Abonnement"> | string
    createdAt?: DateTimeFilter<"Abonnement"> | Date | string
    abonne?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
    cible?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }, "abonneId_cibleId">

  export type AbonnementOrderByWithAggregationInput = {
    abonneId?: SortOrder
    cibleId?: SortOrder
    createdAt?: SortOrder
    _count?: AbonnementCountOrderByAggregateInput
    _max?: AbonnementMaxOrderByAggregateInput
    _min?: AbonnementMinOrderByAggregateInput
  }

  export type AbonnementScalarWhereWithAggregatesInput = {
    AND?: AbonnementScalarWhereWithAggregatesInput | AbonnementScalarWhereWithAggregatesInput[]
    OR?: AbonnementScalarWhereWithAggregatesInput[]
    NOT?: AbonnementScalarWhereWithAggregatesInput | AbonnementScalarWhereWithAggregatesInput[]
    abonneId?: StringWithAggregatesFilter<"Abonnement"> | string
    cibleId?: StringWithAggregatesFilter<"Abonnement"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Abonnement"> | Date | string
  }

  export type UtilisateurCreateInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostCreateNestedManyWithoutAuteurInput
    likes?: LikeCreateNestedManyWithoutUtilisateurInput
    commentaires?: CommentaireCreateNestedManyWithoutAuteurInput
    repartages?: RepostCreateNestedManyWithoutUtilisateurInput
    abonnements?: AbonnementCreateNestedManyWithoutAbonneInput
    abonnes?: AbonnementCreateNestedManyWithoutCibleInput
  }

  export type UtilisateurUncheckedCreateInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostUncheckedCreateNestedManyWithoutAuteurInput
    likes?: LikeUncheckedCreateNestedManyWithoutUtilisateurInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutAuteurInput
    repartages?: RepostUncheckedCreateNestedManyWithoutUtilisateurInput
    abonnements?: AbonnementUncheckedCreateNestedManyWithoutAbonneInput
    abonnes?: AbonnementUncheckedCreateNestedManyWithoutCibleInput
  }

  export type UtilisateurUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUpdateManyWithoutAuteurNestedInput
    likes?: LikeUpdateManyWithoutUtilisateurNestedInput
    commentaires?: CommentaireUpdateManyWithoutAuteurNestedInput
    repartages?: RepostUpdateManyWithoutUtilisateurNestedInput
    abonnements?: AbonnementUpdateManyWithoutAbonneNestedInput
    abonnes?: AbonnementUpdateManyWithoutCibleNestedInput
  }

  export type UtilisateurUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUncheckedUpdateManyWithoutAuteurNestedInput
    likes?: LikeUncheckedUpdateManyWithoutUtilisateurNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutAuteurNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutUtilisateurNestedInput
    abonnements?: AbonnementUncheckedUpdateManyWithoutAbonneNestedInput
    abonnes?: AbonnementUncheckedUpdateManyWithoutCibleNestedInput
  }

  export type UtilisateurCreateManyInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UtilisateurUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UtilisateurUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostCreateInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    auteur: UtilisateurCreateNestedOneWithoutPostsInput
    citePost?: PostCreateNestedOneWithoutCitationsInput
    citations?: PostCreateNestedManyWithoutCitePostInput
    medias?: MediaCreateNestedManyWithoutPostInput
    likes?: LikeCreateNestedManyWithoutPostInput
    commentaires?: CommentaireCreateNestedManyWithoutPostInput
    repartages?: RepostCreateNestedManyWithoutPostInput
  }

  export type PostUncheckedCreateInput = {
    id?: string
    auteurId: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    citePostId?: string | null
    citations?: PostUncheckedCreateNestedManyWithoutCitePostInput
    medias?: MediaUncheckedCreateNestedManyWithoutPostInput
    likes?: LikeUncheckedCreateNestedManyWithoutPostInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutPostInput
    repartages?: RepostUncheckedCreateNestedManyWithoutPostInput
  }

  export type PostUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auteur?: UtilisateurUpdateOneRequiredWithoutPostsNestedInput
    citePost?: PostUpdateOneWithoutCitationsNestedInput
    citations?: PostUpdateManyWithoutCitePostNestedInput
    medias?: MediaUpdateManyWithoutPostNestedInput
    likes?: LikeUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUpdateManyWithoutPostNestedInput
    repartages?: RepostUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    citePostId?: NullableStringFieldUpdateOperationsInput | string | null
    citations?: PostUncheckedUpdateManyWithoutCitePostNestedInput
    medias?: MediaUncheckedUpdateManyWithoutPostNestedInput
    likes?: LikeUncheckedUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutPostNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutPostNestedInput
  }

  export type PostCreateManyInput = {
    id?: string
    auteurId: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    citePostId?: string | null
  }

  export type PostUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    citePostId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MediaCreateInput = {
    id?: string
    url: string
    ordre: number
    largeur?: number | null
    hauteur?: number | null
    post: PostCreateNestedOneWithoutMediasInput
  }

  export type MediaUncheckedCreateInput = {
    id?: string
    postId: string
    url: string
    ordre: number
    largeur?: number | null
    hauteur?: number | null
  }

  export type MediaUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    ordre?: IntFieldUpdateOperationsInput | number
    largeur?: NullableIntFieldUpdateOperationsInput | number | null
    hauteur?: NullableIntFieldUpdateOperationsInput | number | null
    post?: PostUpdateOneRequiredWithoutMediasNestedInput
  }

  export type MediaUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    ordre?: IntFieldUpdateOperationsInput | number
    largeur?: NullableIntFieldUpdateOperationsInput | number | null
    hauteur?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type MediaCreateManyInput = {
    id?: string
    postId: string
    url: string
    ordre: number
    largeur?: number | null
    hauteur?: number | null
  }

  export type MediaUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    ordre?: IntFieldUpdateOperationsInput | number
    largeur?: NullableIntFieldUpdateOperationsInput | number | null
    hauteur?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type MediaUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    ordre?: IntFieldUpdateOperationsInput | number
    largeur?: NullableIntFieldUpdateOperationsInput | number | null
    hauteur?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type LikeCreateInput = {
    post: PostCreateNestedOneWithoutLikesInput
    utilisateur: UtilisateurCreateNestedOneWithoutLikesInput
  }

  export type LikeUncheckedCreateInput = {
    postId: string
    utilisateurId: string
  }

  export type LikeUpdateInput = {
    post?: PostUpdateOneRequiredWithoutLikesNestedInput
    utilisateur?: UtilisateurUpdateOneRequiredWithoutLikesNestedInput
  }

  export type LikeUncheckedUpdateInput = {
    postId?: StringFieldUpdateOperationsInput | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
  }

  export type LikeCreateManyInput = {
    postId: string
    utilisateurId: string
  }

  export type LikeUpdateManyMutationInput = {

  }

  export type LikeUncheckedUpdateManyInput = {
    postId?: StringFieldUpdateOperationsInput | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
  }

  export type CommentaireCreateInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    post: PostCreateNestedOneWithoutCommentairesInput
    auteur: UtilisateurCreateNestedOneWithoutCommentairesInput
    repondA?: CommentaireCreateNestedOneWithoutReponsesInput
    reponses?: CommentaireCreateNestedManyWithoutRepondAInput
  }

  export type CommentaireUncheckedCreateInput = {
    id?: string
    contenu: string
    postId: string
    auteurId: string
    repondAId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    reponses?: CommentaireUncheckedCreateNestedManyWithoutRepondAInput
  }

  export type CommentaireUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    post?: PostUpdateOneRequiredWithoutCommentairesNestedInput
    auteur?: UtilisateurUpdateOneRequiredWithoutCommentairesNestedInput
    repondA?: CommentaireUpdateOneWithoutReponsesNestedInput
    reponses?: CommentaireUpdateManyWithoutRepondANestedInput
  }

  export type CommentaireUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    repondAId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reponses?: CommentaireUncheckedUpdateManyWithoutRepondANestedInput
  }

  export type CommentaireCreateManyInput = {
    id?: string
    contenu: string
    postId: string
    auteurId: string
    repondAId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommentaireUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommentaireUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    repondAId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RepostCreateInput = {
    createdAt?: Date | string
    post: PostCreateNestedOneWithoutRepartagesInput
    utilisateur: UtilisateurCreateNestedOneWithoutRepartagesInput
  }

  export type RepostUncheckedCreateInput = {
    postId: string
    utilisateurId: string
    createdAt?: Date | string
  }

  export type RepostUpdateInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    post?: PostUpdateOneRequiredWithoutRepartagesNestedInput
    utilisateur?: UtilisateurUpdateOneRequiredWithoutRepartagesNestedInput
  }

  export type RepostUncheckedUpdateInput = {
    postId?: StringFieldUpdateOperationsInput | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RepostCreateManyInput = {
    postId: string
    utilisateurId: string
    createdAt?: Date | string
  }

  export type RepostUpdateManyMutationInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RepostUncheckedUpdateManyInput = {
    postId?: StringFieldUpdateOperationsInput | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AbonnementCreateInput = {
    createdAt?: Date | string
    abonne: UtilisateurCreateNestedOneWithoutAbonnementsInput
    cible: UtilisateurCreateNestedOneWithoutAbonnesInput
  }

  export type AbonnementUncheckedCreateInput = {
    abonneId: string
    cibleId: string
    createdAt?: Date | string
  }

  export type AbonnementUpdateInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    abonne?: UtilisateurUpdateOneRequiredWithoutAbonnementsNestedInput
    cible?: UtilisateurUpdateOneRequiredWithoutAbonnesNestedInput
  }

  export type AbonnementUncheckedUpdateInput = {
    abonneId?: StringFieldUpdateOperationsInput | string
    cibleId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AbonnementCreateManyInput = {
    abonneId: string
    cibleId: string
    createdAt?: Date | string
  }

  export type AbonnementUpdateManyMutationInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AbonnementUncheckedUpdateManyInput = {
    abonneId?: StringFieldUpdateOperationsInput | string
    cibleId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type PostListRelationFilter = {
    every?: PostWhereInput
    some?: PostWhereInput
    none?: PostWhereInput
  }

  export type LikeListRelationFilter = {
    every?: LikeWhereInput
    some?: LikeWhereInput
    none?: LikeWhereInput
  }

  export type CommentaireListRelationFilter = {
    every?: CommentaireWhereInput
    some?: CommentaireWhereInput
    none?: CommentaireWhereInput
  }

  export type RepostListRelationFilter = {
    every?: RepostWhereInput
    some?: RepostWhereInput
    none?: RepostWhereInput
  }

  export type AbonnementListRelationFilter = {
    every?: AbonnementWhereInput
    some?: AbonnementWhereInput
    none?: AbonnementWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type PostOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LikeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CommentaireOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RepostOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AbonnementOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UtilisateurCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    pseudo?: SortOrder
    prenoms?: SortOrder
    nom?: SortOrder
    motDePasse?: SortOrder
    imageProfil?: SortOrder
    couleur?: SortOrder
    initiales?: SortOrder
    bio?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UtilisateurMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    pseudo?: SortOrder
    prenoms?: SortOrder
    nom?: SortOrder
    motDePasse?: SortOrder
    imageProfil?: SortOrder
    couleur?: SortOrder
    initiales?: SortOrder
    bio?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UtilisateurMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    pseudo?: SortOrder
    prenoms?: SortOrder
    nom?: SortOrder
    motDePasse?: SortOrder
    imageProfil?: SortOrder
    couleur?: SortOrder
    initiales?: SortOrder
    bio?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UtilisateurScalarRelationFilter = {
    is?: UtilisateurWhereInput
    isNot?: UtilisateurWhereInput
  }

  export type PostNullableScalarRelationFilter = {
    is?: PostWhereInput | null
    isNot?: PostWhereInput | null
  }

  export type MediaListRelationFilter = {
    every?: MediaWhereInput
    some?: MediaWhereInput
    none?: MediaWhereInput
  }

  export type MediaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PostCountOrderByAggregateInput = {
    id?: SortOrder
    auteurId?: SortOrder
    contenu?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    citePostId?: SortOrder
  }

  export type PostMaxOrderByAggregateInput = {
    id?: SortOrder
    auteurId?: SortOrder
    contenu?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    citePostId?: SortOrder
  }

  export type PostMinOrderByAggregateInput = {
    id?: SortOrder
    auteurId?: SortOrder
    contenu?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    citePostId?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type PostScalarRelationFilter = {
    is?: PostWhereInput
    isNot?: PostWhereInput
  }

  export type MediaCountOrderByAggregateInput = {
    id?: SortOrder
    postId?: SortOrder
    url?: SortOrder
    ordre?: SortOrder
    largeur?: SortOrder
    hauteur?: SortOrder
  }

  export type MediaAvgOrderByAggregateInput = {
    ordre?: SortOrder
    largeur?: SortOrder
    hauteur?: SortOrder
  }

  export type MediaMaxOrderByAggregateInput = {
    id?: SortOrder
    postId?: SortOrder
    url?: SortOrder
    ordre?: SortOrder
    largeur?: SortOrder
    hauteur?: SortOrder
  }

  export type MediaMinOrderByAggregateInput = {
    id?: SortOrder
    postId?: SortOrder
    url?: SortOrder
    ordre?: SortOrder
    largeur?: SortOrder
    hauteur?: SortOrder
  }

  export type MediaSumOrderByAggregateInput = {
    ordre?: SortOrder
    largeur?: SortOrder
    hauteur?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type LikePostIdUtilisateurIdCompoundUniqueInput = {
    postId: string
    utilisateurId: string
  }

  export type LikeCountOrderByAggregateInput = {
    postId?: SortOrder
    utilisateurId?: SortOrder
  }

  export type LikeMaxOrderByAggregateInput = {
    postId?: SortOrder
    utilisateurId?: SortOrder
  }

  export type LikeMinOrderByAggregateInput = {
    postId?: SortOrder
    utilisateurId?: SortOrder
  }

  export type CommentaireNullableScalarRelationFilter = {
    is?: CommentaireWhereInput | null
    isNot?: CommentaireWhereInput | null
  }

  export type CommentaireCountOrderByAggregateInput = {
    id?: SortOrder
    contenu?: SortOrder
    postId?: SortOrder
    auteurId?: SortOrder
    repondAId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommentaireMaxOrderByAggregateInput = {
    id?: SortOrder
    contenu?: SortOrder
    postId?: SortOrder
    auteurId?: SortOrder
    repondAId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommentaireMinOrderByAggregateInput = {
    id?: SortOrder
    contenu?: SortOrder
    postId?: SortOrder
    auteurId?: SortOrder
    repondAId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RepostPostIdUtilisateurIdCompoundUniqueInput = {
    postId: string
    utilisateurId: string
  }

  export type RepostCountOrderByAggregateInput = {
    postId?: SortOrder
    utilisateurId?: SortOrder
    createdAt?: SortOrder
  }

  export type RepostMaxOrderByAggregateInput = {
    postId?: SortOrder
    utilisateurId?: SortOrder
    createdAt?: SortOrder
  }

  export type RepostMinOrderByAggregateInput = {
    postId?: SortOrder
    utilisateurId?: SortOrder
    createdAt?: SortOrder
  }

  export type AbonnementAbonneIdCibleIdCompoundUniqueInput = {
    abonneId: string
    cibleId: string
  }

  export type AbonnementCountOrderByAggregateInput = {
    abonneId?: SortOrder
    cibleId?: SortOrder
    createdAt?: SortOrder
  }

  export type AbonnementMaxOrderByAggregateInput = {
    abonneId?: SortOrder
    cibleId?: SortOrder
    createdAt?: SortOrder
  }

  export type AbonnementMinOrderByAggregateInput = {
    abonneId?: SortOrder
    cibleId?: SortOrder
    createdAt?: SortOrder
  }

  export type PostCreateNestedManyWithoutAuteurInput = {
    create?: XOR<PostCreateWithoutAuteurInput, PostUncheckedCreateWithoutAuteurInput> | PostCreateWithoutAuteurInput[] | PostUncheckedCreateWithoutAuteurInput[]
    connectOrCreate?: PostCreateOrConnectWithoutAuteurInput | PostCreateOrConnectWithoutAuteurInput[]
    createMany?: PostCreateManyAuteurInputEnvelope
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
  }

  export type LikeCreateNestedManyWithoutUtilisateurInput = {
    create?: XOR<LikeCreateWithoutUtilisateurInput, LikeUncheckedCreateWithoutUtilisateurInput> | LikeCreateWithoutUtilisateurInput[] | LikeUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: LikeCreateOrConnectWithoutUtilisateurInput | LikeCreateOrConnectWithoutUtilisateurInput[]
    createMany?: LikeCreateManyUtilisateurInputEnvelope
    connect?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
  }

  export type CommentaireCreateNestedManyWithoutAuteurInput = {
    create?: XOR<CommentaireCreateWithoutAuteurInput, CommentaireUncheckedCreateWithoutAuteurInput> | CommentaireCreateWithoutAuteurInput[] | CommentaireUncheckedCreateWithoutAuteurInput[]
    connectOrCreate?: CommentaireCreateOrConnectWithoutAuteurInput | CommentaireCreateOrConnectWithoutAuteurInput[]
    createMany?: CommentaireCreateManyAuteurInputEnvelope
    connect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
  }

  export type RepostCreateNestedManyWithoutUtilisateurInput = {
    create?: XOR<RepostCreateWithoutUtilisateurInput, RepostUncheckedCreateWithoutUtilisateurInput> | RepostCreateWithoutUtilisateurInput[] | RepostUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: RepostCreateOrConnectWithoutUtilisateurInput | RepostCreateOrConnectWithoutUtilisateurInput[]
    createMany?: RepostCreateManyUtilisateurInputEnvelope
    connect?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
  }

  export type AbonnementCreateNestedManyWithoutAbonneInput = {
    create?: XOR<AbonnementCreateWithoutAbonneInput, AbonnementUncheckedCreateWithoutAbonneInput> | AbonnementCreateWithoutAbonneInput[] | AbonnementUncheckedCreateWithoutAbonneInput[]
    connectOrCreate?: AbonnementCreateOrConnectWithoutAbonneInput | AbonnementCreateOrConnectWithoutAbonneInput[]
    createMany?: AbonnementCreateManyAbonneInputEnvelope
    connect?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
  }

  export type AbonnementCreateNestedManyWithoutCibleInput = {
    create?: XOR<AbonnementCreateWithoutCibleInput, AbonnementUncheckedCreateWithoutCibleInput> | AbonnementCreateWithoutCibleInput[] | AbonnementUncheckedCreateWithoutCibleInput[]
    connectOrCreate?: AbonnementCreateOrConnectWithoutCibleInput | AbonnementCreateOrConnectWithoutCibleInput[]
    createMany?: AbonnementCreateManyCibleInputEnvelope
    connect?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
  }

  export type PostUncheckedCreateNestedManyWithoutAuteurInput = {
    create?: XOR<PostCreateWithoutAuteurInput, PostUncheckedCreateWithoutAuteurInput> | PostCreateWithoutAuteurInput[] | PostUncheckedCreateWithoutAuteurInput[]
    connectOrCreate?: PostCreateOrConnectWithoutAuteurInput | PostCreateOrConnectWithoutAuteurInput[]
    createMany?: PostCreateManyAuteurInputEnvelope
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
  }

  export type LikeUncheckedCreateNestedManyWithoutUtilisateurInput = {
    create?: XOR<LikeCreateWithoutUtilisateurInput, LikeUncheckedCreateWithoutUtilisateurInput> | LikeCreateWithoutUtilisateurInput[] | LikeUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: LikeCreateOrConnectWithoutUtilisateurInput | LikeCreateOrConnectWithoutUtilisateurInput[]
    createMany?: LikeCreateManyUtilisateurInputEnvelope
    connect?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
  }

  export type CommentaireUncheckedCreateNestedManyWithoutAuteurInput = {
    create?: XOR<CommentaireCreateWithoutAuteurInput, CommentaireUncheckedCreateWithoutAuteurInput> | CommentaireCreateWithoutAuteurInput[] | CommentaireUncheckedCreateWithoutAuteurInput[]
    connectOrCreate?: CommentaireCreateOrConnectWithoutAuteurInput | CommentaireCreateOrConnectWithoutAuteurInput[]
    createMany?: CommentaireCreateManyAuteurInputEnvelope
    connect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
  }

  export type RepostUncheckedCreateNestedManyWithoutUtilisateurInput = {
    create?: XOR<RepostCreateWithoutUtilisateurInput, RepostUncheckedCreateWithoutUtilisateurInput> | RepostCreateWithoutUtilisateurInput[] | RepostUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: RepostCreateOrConnectWithoutUtilisateurInput | RepostCreateOrConnectWithoutUtilisateurInput[]
    createMany?: RepostCreateManyUtilisateurInputEnvelope
    connect?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
  }

  export type AbonnementUncheckedCreateNestedManyWithoutAbonneInput = {
    create?: XOR<AbonnementCreateWithoutAbonneInput, AbonnementUncheckedCreateWithoutAbonneInput> | AbonnementCreateWithoutAbonneInput[] | AbonnementUncheckedCreateWithoutAbonneInput[]
    connectOrCreate?: AbonnementCreateOrConnectWithoutAbonneInput | AbonnementCreateOrConnectWithoutAbonneInput[]
    createMany?: AbonnementCreateManyAbonneInputEnvelope
    connect?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
  }

  export type AbonnementUncheckedCreateNestedManyWithoutCibleInput = {
    create?: XOR<AbonnementCreateWithoutCibleInput, AbonnementUncheckedCreateWithoutCibleInput> | AbonnementCreateWithoutCibleInput[] | AbonnementUncheckedCreateWithoutCibleInput[]
    connectOrCreate?: AbonnementCreateOrConnectWithoutCibleInput | AbonnementCreateOrConnectWithoutCibleInput[]
    createMany?: AbonnementCreateManyCibleInputEnvelope
    connect?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type PostUpdateManyWithoutAuteurNestedInput = {
    create?: XOR<PostCreateWithoutAuteurInput, PostUncheckedCreateWithoutAuteurInput> | PostCreateWithoutAuteurInput[] | PostUncheckedCreateWithoutAuteurInput[]
    connectOrCreate?: PostCreateOrConnectWithoutAuteurInput | PostCreateOrConnectWithoutAuteurInput[]
    upsert?: PostUpsertWithWhereUniqueWithoutAuteurInput | PostUpsertWithWhereUniqueWithoutAuteurInput[]
    createMany?: PostCreateManyAuteurInputEnvelope
    set?: PostWhereUniqueInput | PostWhereUniqueInput[]
    disconnect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    delete?: PostWhereUniqueInput | PostWhereUniqueInput[]
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    update?: PostUpdateWithWhereUniqueWithoutAuteurInput | PostUpdateWithWhereUniqueWithoutAuteurInput[]
    updateMany?: PostUpdateManyWithWhereWithoutAuteurInput | PostUpdateManyWithWhereWithoutAuteurInput[]
    deleteMany?: PostScalarWhereInput | PostScalarWhereInput[]
  }

  export type LikeUpdateManyWithoutUtilisateurNestedInput = {
    create?: XOR<LikeCreateWithoutUtilisateurInput, LikeUncheckedCreateWithoutUtilisateurInput> | LikeCreateWithoutUtilisateurInput[] | LikeUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: LikeCreateOrConnectWithoutUtilisateurInput | LikeCreateOrConnectWithoutUtilisateurInput[]
    upsert?: LikeUpsertWithWhereUniqueWithoutUtilisateurInput | LikeUpsertWithWhereUniqueWithoutUtilisateurInput[]
    createMany?: LikeCreateManyUtilisateurInputEnvelope
    set?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    disconnect?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    delete?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    connect?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    update?: LikeUpdateWithWhereUniqueWithoutUtilisateurInput | LikeUpdateWithWhereUniqueWithoutUtilisateurInput[]
    updateMany?: LikeUpdateManyWithWhereWithoutUtilisateurInput | LikeUpdateManyWithWhereWithoutUtilisateurInput[]
    deleteMany?: LikeScalarWhereInput | LikeScalarWhereInput[]
  }

  export type CommentaireUpdateManyWithoutAuteurNestedInput = {
    create?: XOR<CommentaireCreateWithoutAuteurInput, CommentaireUncheckedCreateWithoutAuteurInput> | CommentaireCreateWithoutAuteurInput[] | CommentaireUncheckedCreateWithoutAuteurInput[]
    connectOrCreate?: CommentaireCreateOrConnectWithoutAuteurInput | CommentaireCreateOrConnectWithoutAuteurInput[]
    upsert?: CommentaireUpsertWithWhereUniqueWithoutAuteurInput | CommentaireUpsertWithWhereUniqueWithoutAuteurInput[]
    createMany?: CommentaireCreateManyAuteurInputEnvelope
    set?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    disconnect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    delete?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    connect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    update?: CommentaireUpdateWithWhereUniqueWithoutAuteurInput | CommentaireUpdateWithWhereUniqueWithoutAuteurInput[]
    updateMany?: CommentaireUpdateManyWithWhereWithoutAuteurInput | CommentaireUpdateManyWithWhereWithoutAuteurInput[]
    deleteMany?: CommentaireScalarWhereInput | CommentaireScalarWhereInput[]
  }

  export type RepostUpdateManyWithoutUtilisateurNestedInput = {
    create?: XOR<RepostCreateWithoutUtilisateurInput, RepostUncheckedCreateWithoutUtilisateurInput> | RepostCreateWithoutUtilisateurInput[] | RepostUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: RepostCreateOrConnectWithoutUtilisateurInput | RepostCreateOrConnectWithoutUtilisateurInput[]
    upsert?: RepostUpsertWithWhereUniqueWithoutUtilisateurInput | RepostUpsertWithWhereUniqueWithoutUtilisateurInput[]
    createMany?: RepostCreateManyUtilisateurInputEnvelope
    set?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    disconnect?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    delete?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    connect?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    update?: RepostUpdateWithWhereUniqueWithoutUtilisateurInput | RepostUpdateWithWhereUniqueWithoutUtilisateurInput[]
    updateMany?: RepostUpdateManyWithWhereWithoutUtilisateurInput | RepostUpdateManyWithWhereWithoutUtilisateurInput[]
    deleteMany?: RepostScalarWhereInput | RepostScalarWhereInput[]
  }

  export type AbonnementUpdateManyWithoutAbonneNestedInput = {
    create?: XOR<AbonnementCreateWithoutAbonneInput, AbonnementUncheckedCreateWithoutAbonneInput> | AbonnementCreateWithoutAbonneInput[] | AbonnementUncheckedCreateWithoutAbonneInput[]
    connectOrCreate?: AbonnementCreateOrConnectWithoutAbonneInput | AbonnementCreateOrConnectWithoutAbonneInput[]
    upsert?: AbonnementUpsertWithWhereUniqueWithoutAbonneInput | AbonnementUpsertWithWhereUniqueWithoutAbonneInput[]
    createMany?: AbonnementCreateManyAbonneInputEnvelope
    set?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    disconnect?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    delete?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    connect?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    update?: AbonnementUpdateWithWhereUniqueWithoutAbonneInput | AbonnementUpdateWithWhereUniqueWithoutAbonneInput[]
    updateMany?: AbonnementUpdateManyWithWhereWithoutAbonneInput | AbonnementUpdateManyWithWhereWithoutAbonneInput[]
    deleteMany?: AbonnementScalarWhereInput | AbonnementScalarWhereInput[]
  }

  export type AbonnementUpdateManyWithoutCibleNestedInput = {
    create?: XOR<AbonnementCreateWithoutCibleInput, AbonnementUncheckedCreateWithoutCibleInput> | AbonnementCreateWithoutCibleInput[] | AbonnementUncheckedCreateWithoutCibleInput[]
    connectOrCreate?: AbonnementCreateOrConnectWithoutCibleInput | AbonnementCreateOrConnectWithoutCibleInput[]
    upsert?: AbonnementUpsertWithWhereUniqueWithoutCibleInput | AbonnementUpsertWithWhereUniqueWithoutCibleInput[]
    createMany?: AbonnementCreateManyCibleInputEnvelope
    set?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    disconnect?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    delete?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    connect?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    update?: AbonnementUpdateWithWhereUniqueWithoutCibleInput | AbonnementUpdateWithWhereUniqueWithoutCibleInput[]
    updateMany?: AbonnementUpdateManyWithWhereWithoutCibleInput | AbonnementUpdateManyWithWhereWithoutCibleInput[]
    deleteMany?: AbonnementScalarWhereInput | AbonnementScalarWhereInput[]
  }

  export type PostUncheckedUpdateManyWithoutAuteurNestedInput = {
    create?: XOR<PostCreateWithoutAuteurInput, PostUncheckedCreateWithoutAuteurInput> | PostCreateWithoutAuteurInput[] | PostUncheckedCreateWithoutAuteurInput[]
    connectOrCreate?: PostCreateOrConnectWithoutAuteurInput | PostCreateOrConnectWithoutAuteurInput[]
    upsert?: PostUpsertWithWhereUniqueWithoutAuteurInput | PostUpsertWithWhereUniqueWithoutAuteurInput[]
    createMany?: PostCreateManyAuteurInputEnvelope
    set?: PostWhereUniqueInput | PostWhereUniqueInput[]
    disconnect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    delete?: PostWhereUniqueInput | PostWhereUniqueInput[]
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    update?: PostUpdateWithWhereUniqueWithoutAuteurInput | PostUpdateWithWhereUniqueWithoutAuteurInput[]
    updateMany?: PostUpdateManyWithWhereWithoutAuteurInput | PostUpdateManyWithWhereWithoutAuteurInput[]
    deleteMany?: PostScalarWhereInput | PostScalarWhereInput[]
  }

  export type LikeUncheckedUpdateManyWithoutUtilisateurNestedInput = {
    create?: XOR<LikeCreateWithoutUtilisateurInput, LikeUncheckedCreateWithoutUtilisateurInput> | LikeCreateWithoutUtilisateurInput[] | LikeUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: LikeCreateOrConnectWithoutUtilisateurInput | LikeCreateOrConnectWithoutUtilisateurInput[]
    upsert?: LikeUpsertWithWhereUniqueWithoutUtilisateurInput | LikeUpsertWithWhereUniqueWithoutUtilisateurInput[]
    createMany?: LikeCreateManyUtilisateurInputEnvelope
    set?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    disconnect?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    delete?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    connect?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    update?: LikeUpdateWithWhereUniqueWithoutUtilisateurInput | LikeUpdateWithWhereUniqueWithoutUtilisateurInput[]
    updateMany?: LikeUpdateManyWithWhereWithoutUtilisateurInput | LikeUpdateManyWithWhereWithoutUtilisateurInput[]
    deleteMany?: LikeScalarWhereInput | LikeScalarWhereInput[]
  }

  export type CommentaireUncheckedUpdateManyWithoutAuteurNestedInput = {
    create?: XOR<CommentaireCreateWithoutAuteurInput, CommentaireUncheckedCreateWithoutAuteurInput> | CommentaireCreateWithoutAuteurInput[] | CommentaireUncheckedCreateWithoutAuteurInput[]
    connectOrCreate?: CommentaireCreateOrConnectWithoutAuteurInput | CommentaireCreateOrConnectWithoutAuteurInput[]
    upsert?: CommentaireUpsertWithWhereUniqueWithoutAuteurInput | CommentaireUpsertWithWhereUniqueWithoutAuteurInput[]
    createMany?: CommentaireCreateManyAuteurInputEnvelope
    set?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    disconnect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    delete?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    connect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    update?: CommentaireUpdateWithWhereUniqueWithoutAuteurInput | CommentaireUpdateWithWhereUniqueWithoutAuteurInput[]
    updateMany?: CommentaireUpdateManyWithWhereWithoutAuteurInput | CommentaireUpdateManyWithWhereWithoutAuteurInput[]
    deleteMany?: CommentaireScalarWhereInput | CommentaireScalarWhereInput[]
  }

  export type RepostUncheckedUpdateManyWithoutUtilisateurNestedInput = {
    create?: XOR<RepostCreateWithoutUtilisateurInput, RepostUncheckedCreateWithoutUtilisateurInput> | RepostCreateWithoutUtilisateurInput[] | RepostUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: RepostCreateOrConnectWithoutUtilisateurInput | RepostCreateOrConnectWithoutUtilisateurInput[]
    upsert?: RepostUpsertWithWhereUniqueWithoutUtilisateurInput | RepostUpsertWithWhereUniqueWithoutUtilisateurInput[]
    createMany?: RepostCreateManyUtilisateurInputEnvelope
    set?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    disconnect?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    delete?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    connect?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    update?: RepostUpdateWithWhereUniqueWithoutUtilisateurInput | RepostUpdateWithWhereUniqueWithoutUtilisateurInput[]
    updateMany?: RepostUpdateManyWithWhereWithoutUtilisateurInput | RepostUpdateManyWithWhereWithoutUtilisateurInput[]
    deleteMany?: RepostScalarWhereInput | RepostScalarWhereInput[]
  }

  export type AbonnementUncheckedUpdateManyWithoutAbonneNestedInput = {
    create?: XOR<AbonnementCreateWithoutAbonneInput, AbonnementUncheckedCreateWithoutAbonneInput> | AbonnementCreateWithoutAbonneInput[] | AbonnementUncheckedCreateWithoutAbonneInput[]
    connectOrCreate?: AbonnementCreateOrConnectWithoutAbonneInput | AbonnementCreateOrConnectWithoutAbonneInput[]
    upsert?: AbonnementUpsertWithWhereUniqueWithoutAbonneInput | AbonnementUpsertWithWhereUniqueWithoutAbonneInput[]
    createMany?: AbonnementCreateManyAbonneInputEnvelope
    set?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    disconnect?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    delete?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    connect?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    update?: AbonnementUpdateWithWhereUniqueWithoutAbonneInput | AbonnementUpdateWithWhereUniqueWithoutAbonneInput[]
    updateMany?: AbonnementUpdateManyWithWhereWithoutAbonneInput | AbonnementUpdateManyWithWhereWithoutAbonneInput[]
    deleteMany?: AbonnementScalarWhereInput | AbonnementScalarWhereInput[]
  }

  export type AbonnementUncheckedUpdateManyWithoutCibleNestedInput = {
    create?: XOR<AbonnementCreateWithoutCibleInput, AbonnementUncheckedCreateWithoutCibleInput> | AbonnementCreateWithoutCibleInput[] | AbonnementUncheckedCreateWithoutCibleInput[]
    connectOrCreate?: AbonnementCreateOrConnectWithoutCibleInput | AbonnementCreateOrConnectWithoutCibleInput[]
    upsert?: AbonnementUpsertWithWhereUniqueWithoutCibleInput | AbonnementUpsertWithWhereUniqueWithoutCibleInput[]
    createMany?: AbonnementCreateManyCibleInputEnvelope
    set?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    disconnect?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    delete?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    connect?: AbonnementWhereUniqueInput | AbonnementWhereUniqueInput[]
    update?: AbonnementUpdateWithWhereUniqueWithoutCibleInput | AbonnementUpdateWithWhereUniqueWithoutCibleInput[]
    updateMany?: AbonnementUpdateManyWithWhereWithoutCibleInput | AbonnementUpdateManyWithWhereWithoutCibleInput[]
    deleteMany?: AbonnementScalarWhereInput | AbonnementScalarWhereInput[]
  }

  export type UtilisateurCreateNestedOneWithoutPostsInput = {
    create?: XOR<UtilisateurCreateWithoutPostsInput, UtilisateurUncheckedCreateWithoutPostsInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutPostsInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type PostCreateNestedOneWithoutCitationsInput = {
    create?: XOR<PostCreateWithoutCitationsInput, PostUncheckedCreateWithoutCitationsInput>
    connectOrCreate?: PostCreateOrConnectWithoutCitationsInput
    connect?: PostWhereUniqueInput
  }

  export type PostCreateNestedManyWithoutCitePostInput = {
    create?: XOR<PostCreateWithoutCitePostInput, PostUncheckedCreateWithoutCitePostInput> | PostCreateWithoutCitePostInput[] | PostUncheckedCreateWithoutCitePostInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCitePostInput | PostCreateOrConnectWithoutCitePostInput[]
    createMany?: PostCreateManyCitePostInputEnvelope
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
  }

  export type MediaCreateNestedManyWithoutPostInput = {
    create?: XOR<MediaCreateWithoutPostInput, MediaUncheckedCreateWithoutPostInput> | MediaCreateWithoutPostInput[] | MediaUncheckedCreateWithoutPostInput[]
    connectOrCreate?: MediaCreateOrConnectWithoutPostInput | MediaCreateOrConnectWithoutPostInput[]
    createMany?: MediaCreateManyPostInputEnvelope
    connect?: MediaWhereUniqueInput | MediaWhereUniqueInput[]
  }

  export type LikeCreateNestedManyWithoutPostInput = {
    create?: XOR<LikeCreateWithoutPostInput, LikeUncheckedCreateWithoutPostInput> | LikeCreateWithoutPostInput[] | LikeUncheckedCreateWithoutPostInput[]
    connectOrCreate?: LikeCreateOrConnectWithoutPostInput | LikeCreateOrConnectWithoutPostInput[]
    createMany?: LikeCreateManyPostInputEnvelope
    connect?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
  }

  export type CommentaireCreateNestedManyWithoutPostInput = {
    create?: XOR<CommentaireCreateWithoutPostInput, CommentaireUncheckedCreateWithoutPostInput> | CommentaireCreateWithoutPostInput[] | CommentaireUncheckedCreateWithoutPostInput[]
    connectOrCreate?: CommentaireCreateOrConnectWithoutPostInput | CommentaireCreateOrConnectWithoutPostInput[]
    createMany?: CommentaireCreateManyPostInputEnvelope
    connect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
  }

  export type RepostCreateNestedManyWithoutPostInput = {
    create?: XOR<RepostCreateWithoutPostInput, RepostUncheckedCreateWithoutPostInput> | RepostCreateWithoutPostInput[] | RepostUncheckedCreateWithoutPostInput[]
    connectOrCreate?: RepostCreateOrConnectWithoutPostInput | RepostCreateOrConnectWithoutPostInput[]
    createMany?: RepostCreateManyPostInputEnvelope
    connect?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
  }

  export type PostUncheckedCreateNestedManyWithoutCitePostInput = {
    create?: XOR<PostCreateWithoutCitePostInput, PostUncheckedCreateWithoutCitePostInput> | PostCreateWithoutCitePostInput[] | PostUncheckedCreateWithoutCitePostInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCitePostInput | PostCreateOrConnectWithoutCitePostInput[]
    createMany?: PostCreateManyCitePostInputEnvelope
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
  }

  export type MediaUncheckedCreateNestedManyWithoutPostInput = {
    create?: XOR<MediaCreateWithoutPostInput, MediaUncheckedCreateWithoutPostInput> | MediaCreateWithoutPostInput[] | MediaUncheckedCreateWithoutPostInput[]
    connectOrCreate?: MediaCreateOrConnectWithoutPostInput | MediaCreateOrConnectWithoutPostInput[]
    createMany?: MediaCreateManyPostInputEnvelope
    connect?: MediaWhereUniqueInput | MediaWhereUniqueInput[]
  }

  export type LikeUncheckedCreateNestedManyWithoutPostInput = {
    create?: XOR<LikeCreateWithoutPostInput, LikeUncheckedCreateWithoutPostInput> | LikeCreateWithoutPostInput[] | LikeUncheckedCreateWithoutPostInput[]
    connectOrCreate?: LikeCreateOrConnectWithoutPostInput | LikeCreateOrConnectWithoutPostInput[]
    createMany?: LikeCreateManyPostInputEnvelope
    connect?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
  }

  export type CommentaireUncheckedCreateNestedManyWithoutPostInput = {
    create?: XOR<CommentaireCreateWithoutPostInput, CommentaireUncheckedCreateWithoutPostInput> | CommentaireCreateWithoutPostInput[] | CommentaireUncheckedCreateWithoutPostInput[]
    connectOrCreate?: CommentaireCreateOrConnectWithoutPostInput | CommentaireCreateOrConnectWithoutPostInput[]
    createMany?: CommentaireCreateManyPostInputEnvelope
    connect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
  }

  export type RepostUncheckedCreateNestedManyWithoutPostInput = {
    create?: XOR<RepostCreateWithoutPostInput, RepostUncheckedCreateWithoutPostInput> | RepostCreateWithoutPostInput[] | RepostUncheckedCreateWithoutPostInput[]
    connectOrCreate?: RepostCreateOrConnectWithoutPostInput | RepostCreateOrConnectWithoutPostInput[]
    createMany?: RepostCreateManyPostInputEnvelope
    connect?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
  }

  export type UtilisateurUpdateOneRequiredWithoutPostsNestedInput = {
    create?: XOR<UtilisateurCreateWithoutPostsInput, UtilisateurUncheckedCreateWithoutPostsInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutPostsInput
    upsert?: UtilisateurUpsertWithoutPostsInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutPostsInput, UtilisateurUpdateWithoutPostsInput>, UtilisateurUncheckedUpdateWithoutPostsInput>
  }

  export type PostUpdateOneWithoutCitationsNestedInput = {
    create?: XOR<PostCreateWithoutCitationsInput, PostUncheckedCreateWithoutCitationsInput>
    connectOrCreate?: PostCreateOrConnectWithoutCitationsInput
    upsert?: PostUpsertWithoutCitationsInput
    disconnect?: PostWhereInput | boolean
    delete?: PostWhereInput | boolean
    connect?: PostWhereUniqueInput
    update?: XOR<XOR<PostUpdateToOneWithWhereWithoutCitationsInput, PostUpdateWithoutCitationsInput>, PostUncheckedUpdateWithoutCitationsInput>
  }

  export type PostUpdateManyWithoutCitePostNestedInput = {
    create?: XOR<PostCreateWithoutCitePostInput, PostUncheckedCreateWithoutCitePostInput> | PostCreateWithoutCitePostInput[] | PostUncheckedCreateWithoutCitePostInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCitePostInput | PostCreateOrConnectWithoutCitePostInput[]
    upsert?: PostUpsertWithWhereUniqueWithoutCitePostInput | PostUpsertWithWhereUniqueWithoutCitePostInput[]
    createMany?: PostCreateManyCitePostInputEnvelope
    set?: PostWhereUniqueInput | PostWhereUniqueInput[]
    disconnect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    delete?: PostWhereUniqueInput | PostWhereUniqueInput[]
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    update?: PostUpdateWithWhereUniqueWithoutCitePostInput | PostUpdateWithWhereUniqueWithoutCitePostInput[]
    updateMany?: PostUpdateManyWithWhereWithoutCitePostInput | PostUpdateManyWithWhereWithoutCitePostInput[]
    deleteMany?: PostScalarWhereInput | PostScalarWhereInput[]
  }

  export type MediaUpdateManyWithoutPostNestedInput = {
    create?: XOR<MediaCreateWithoutPostInput, MediaUncheckedCreateWithoutPostInput> | MediaCreateWithoutPostInput[] | MediaUncheckedCreateWithoutPostInput[]
    connectOrCreate?: MediaCreateOrConnectWithoutPostInput | MediaCreateOrConnectWithoutPostInput[]
    upsert?: MediaUpsertWithWhereUniqueWithoutPostInput | MediaUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: MediaCreateManyPostInputEnvelope
    set?: MediaWhereUniqueInput | MediaWhereUniqueInput[]
    disconnect?: MediaWhereUniqueInput | MediaWhereUniqueInput[]
    delete?: MediaWhereUniqueInput | MediaWhereUniqueInput[]
    connect?: MediaWhereUniqueInput | MediaWhereUniqueInput[]
    update?: MediaUpdateWithWhereUniqueWithoutPostInput | MediaUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: MediaUpdateManyWithWhereWithoutPostInput | MediaUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: MediaScalarWhereInput | MediaScalarWhereInput[]
  }

  export type LikeUpdateManyWithoutPostNestedInput = {
    create?: XOR<LikeCreateWithoutPostInput, LikeUncheckedCreateWithoutPostInput> | LikeCreateWithoutPostInput[] | LikeUncheckedCreateWithoutPostInput[]
    connectOrCreate?: LikeCreateOrConnectWithoutPostInput | LikeCreateOrConnectWithoutPostInput[]
    upsert?: LikeUpsertWithWhereUniqueWithoutPostInput | LikeUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: LikeCreateManyPostInputEnvelope
    set?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    disconnect?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    delete?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    connect?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    update?: LikeUpdateWithWhereUniqueWithoutPostInput | LikeUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: LikeUpdateManyWithWhereWithoutPostInput | LikeUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: LikeScalarWhereInput | LikeScalarWhereInput[]
  }

  export type CommentaireUpdateManyWithoutPostNestedInput = {
    create?: XOR<CommentaireCreateWithoutPostInput, CommentaireUncheckedCreateWithoutPostInput> | CommentaireCreateWithoutPostInput[] | CommentaireUncheckedCreateWithoutPostInput[]
    connectOrCreate?: CommentaireCreateOrConnectWithoutPostInput | CommentaireCreateOrConnectWithoutPostInput[]
    upsert?: CommentaireUpsertWithWhereUniqueWithoutPostInput | CommentaireUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: CommentaireCreateManyPostInputEnvelope
    set?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    disconnect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    delete?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    connect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    update?: CommentaireUpdateWithWhereUniqueWithoutPostInput | CommentaireUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: CommentaireUpdateManyWithWhereWithoutPostInput | CommentaireUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: CommentaireScalarWhereInput | CommentaireScalarWhereInput[]
  }

  export type RepostUpdateManyWithoutPostNestedInput = {
    create?: XOR<RepostCreateWithoutPostInput, RepostUncheckedCreateWithoutPostInput> | RepostCreateWithoutPostInput[] | RepostUncheckedCreateWithoutPostInput[]
    connectOrCreate?: RepostCreateOrConnectWithoutPostInput | RepostCreateOrConnectWithoutPostInput[]
    upsert?: RepostUpsertWithWhereUniqueWithoutPostInput | RepostUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: RepostCreateManyPostInputEnvelope
    set?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    disconnect?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    delete?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    connect?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    update?: RepostUpdateWithWhereUniqueWithoutPostInput | RepostUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: RepostUpdateManyWithWhereWithoutPostInput | RepostUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: RepostScalarWhereInput | RepostScalarWhereInput[]
  }

  export type PostUncheckedUpdateManyWithoutCitePostNestedInput = {
    create?: XOR<PostCreateWithoutCitePostInput, PostUncheckedCreateWithoutCitePostInput> | PostCreateWithoutCitePostInput[] | PostUncheckedCreateWithoutCitePostInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCitePostInput | PostCreateOrConnectWithoutCitePostInput[]
    upsert?: PostUpsertWithWhereUniqueWithoutCitePostInput | PostUpsertWithWhereUniqueWithoutCitePostInput[]
    createMany?: PostCreateManyCitePostInputEnvelope
    set?: PostWhereUniqueInput | PostWhereUniqueInput[]
    disconnect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    delete?: PostWhereUniqueInput | PostWhereUniqueInput[]
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    update?: PostUpdateWithWhereUniqueWithoutCitePostInput | PostUpdateWithWhereUniqueWithoutCitePostInput[]
    updateMany?: PostUpdateManyWithWhereWithoutCitePostInput | PostUpdateManyWithWhereWithoutCitePostInput[]
    deleteMany?: PostScalarWhereInput | PostScalarWhereInput[]
  }

  export type MediaUncheckedUpdateManyWithoutPostNestedInput = {
    create?: XOR<MediaCreateWithoutPostInput, MediaUncheckedCreateWithoutPostInput> | MediaCreateWithoutPostInput[] | MediaUncheckedCreateWithoutPostInput[]
    connectOrCreate?: MediaCreateOrConnectWithoutPostInput | MediaCreateOrConnectWithoutPostInput[]
    upsert?: MediaUpsertWithWhereUniqueWithoutPostInput | MediaUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: MediaCreateManyPostInputEnvelope
    set?: MediaWhereUniqueInput | MediaWhereUniqueInput[]
    disconnect?: MediaWhereUniqueInput | MediaWhereUniqueInput[]
    delete?: MediaWhereUniqueInput | MediaWhereUniqueInput[]
    connect?: MediaWhereUniqueInput | MediaWhereUniqueInput[]
    update?: MediaUpdateWithWhereUniqueWithoutPostInput | MediaUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: MediaUpdateManyWithWhereWithoutPostInput | MediaUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: MediaScalarWhereInput | MediaScalarWhereInput[]
  }

  export type LikeUncheckedUpdateManyWithoutPostNestedInput = {
    create?: XOR<LikeCreateWithoutPostInput, LikeUncheckedCreateWithoutPostInput> | LikeCreateWithoutPostInput[] | LikeUncheckedCreateWithoutPostInput[]
    connectOrCreate?: LikeCreateOrConnectWithoutPostInput | LikeCreateOrConnectWithoutPostInput[]
    upsert?: LikeUpsertWithWhereUniqueWithoutPostInput | LikeUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: LikeCreateManyPostInputEnvelope
    set?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    disconnect?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    delete?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    connect?: LikeWhereUniqueInput | LikeWhereUniqueInput[]
    update?: LikeUpdateWithWhereUniqueWithoutPostInput | LikeUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: LikeUpdateManyWithWhereWithoutPostInput | LikeUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: LikeScalarWhereInput | LikeScalarWhereInput[]
  }

  export type CommentaireUncheckedUpdateManyWithoutPostNestedInput = {
    create?: XOR<CommentaireCreateWithoutPostInput, CommentaireUncheckedCreateWithoutPostInput> | CommentaireCreateWithoutPostInput[] | CommentaireUncheckedCreateWithoutPostInput[]
    connectOrCreate?: CommentaireCreateOrConnectWithoutPostInput | CommentaireCreateOrConnectWithoutPostInput[]
    upsert?: CommentaireUpsertWithWhereUniqueWithoutPostInput | CommentaireUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: CommentaireCreateManyPostInputEnvelope
    set?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    disconnect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    delete?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    connect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    update?: CommentaireUpdateWithWhereUniqueWithoutPostInput | CommentaireUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: CommentaireUpdateManyWithWhereWithoutPostInput | CommentaireUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: CommentaireScalarWhereInput | CommentaireScalarWhereInput[]
  }

  export type RepostUncheckedUpdateManyWithoutPostNestedInput = {
    create?: XOR<RepostCreateWithoutPostInput, RepostUncheckedCreateWithoutPostInput> | RepostCreateWithoutPostInput[] | RepostUncheckedCreateWithoutPostInput[]
    connectOrCreate?: RepostCreateOrConnectWithoutPostInput | RepostCreateOrConnectWithoutPostInput[]
    upsert?: RepostUpsertWithWhereUniqueWithoutPostInput | RepostUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: RepostCreateManyPostInputEnvelope
    set?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    disconnect?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    delete?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    connect?: RepostWhereUniqueInput | RepostWhereUniqueInput[]
    update?: RepostUpdateWithWhereUniqueWithoutPostInput | RepostUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: RepostUpdateManyWithWhereWithoutPostInput | RepostUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: RepostScalarWhereInput | RepostScalarWhereInput[]
  }

  export type PostCreateNestedOneWithoutMediasInput = {
    create?: XOR<PostCreateWithoutMediasInput, PostUncheckedCreateWithoutMediasInput>
    connectOrCreate?: PostCreateOrConnectWithoutMediasInput
    connect?: PostWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PostUpdateOneRequiredWithoutMediasNestedInput = {
    create?: XOR<PostCreateWithoutMediasInput, PostUncheckedCreateWithoutMediasInput>
    connectOrCreate?: PostCreateOrConnectWithoutMediasInput
    upsert?: PostUpsertWithoutMediasInput
    connect?: PostWhereUniqueInput
    update?: XOR<XOR<PostUpdateToOneWithWhereWithoutMediasInput, PostUpdateWithoutMediasInput>, PostUncheckedUpdateWithoutMediasInput>
  }

  export type PostCreateNestedOneWithoutLikesInput = {
    create?: XOR<PostCreateWithoutLikesInput, PostUncheckedCreateWithoutLikesInput>
    connectOrCreate?: PostCreateOrConnectWithoutLikesInput
    connect?: PostWhereUniqueInput
  }

  export type UtilisateurCreateNestedOneWithoutLikesInput = {
    create?: XOR<UtilisateurCreateWithoutLikesInput, UtilisateurUncheckedCreateWithoutLikesInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutLikesInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type PostUpdateOneRequiredWithoutLikesNestedInput = {
    create?: XOR<PostCreateWithoutLikesInput, PostUncheckedCreateWithoutLikesInput>
    connectOrCreate?: PostCreateOrConnectWithoutLikesInput
    upsert?: PostUpsertWithoutLikesInput
    connect?: PostWhereUniqueInput
    update?: XOR<XOR<PostUpdateToOneWithWhereWithoutLikesInput, PostUpdateWithoutLikesInput>, PostUncheckedUpdateWithoutLikesInput>
  }

  export type UtilisateurUpdateOneRequiredWithoutLikesNestedInput = {
    create?: XOR<UtilisateurCreateWithoutLikesInput, UtilisateurUncheckedCreateWithoutLikesInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutLikesInput
    upsert?: UtilisateurUpsertWithoutLikesInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutLikesInput, UtilisateurUpdateWithoutLikesInput>, UtilisateurUncheckedUpdateWithoutLikesInput>
  }

  export type PostCreateNestedOneWithoutCommentairesInput = {
    create?: XOR<PostCreateWithoutCommentairesInput, PostUncheckedCreateWithoutCommentairesInput>
    connectOrCreate?: PostCreateOrConnectWithoutCommentairesInput
    connect?: PostWhereUniqueInput
  }

  export type UtilisateurCreateNestedOneWithoutCommentairesInput = {
    create?: XOR<UtilisateurCreateWithoutCommentairesInput, UtilisateurUncheckedCreateWithoutCommentairesInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutCommentairesInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type CommentaireCreateNestedOneWithoutReponsesInput = {
    create?: XOR<CommentaireCreateWithoutReponsesInput, CommentaireUncheckedCreateWithoutReponsesInput>
    connectOrCreate?: CommentaireCreateOrConnectWithoutReponsesInput
    connect?: CommentaireWhereUniqueInput
  }

  export type CommentaireCreateNestedManyWithoutRepondAInput = {
    create?: XOR<CommentaireCreateWithoutRepondAInput, CommentaireUncheckedCreateWithoutRepondAInput> | CommentaireCreateWithoutRepondAInput[] | CommentaireUncheckedCreateWithoutRepondAInput[]
    connectOrCreate?: CommentaireCreateOrConnectWithoutRepondAInput | CommentaireCreateOrConnectWithoutRepondAInput[]
    createMany?: CommentaireCreateManyRepondAInputEnvelope
    connect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
  }

  export type CommentaireUncheckedCreateNestedManyWithoutRepondAInput = {
    create?: XOR<CommentaireCreateWithoutRepondAInput, CommentaireUncheckedCreateWithoutRepondAInput> | CommentaireCreateWithoutRepondAInput[] | CommentaireUncheckedCreateWithoutRepondAInput[]
    connectOrCreate?: CommentaireCreateOrConnectWithoutRepondAInput | CommentaireCreateOrConnectWithoutRepondAInput[]
    createMany?: CommentaireCreateManyRepondAInputEnvelope
    connect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
  }

  export type PostUpdateOneRequiredWithoutCommentairesNestedInput = {
    create?: XOR<PostCreateWithoutCommentairesInput, PostUncheckedCreateWithoutCommentairesInput>
    connectOrCreate?: PostCreateOrConnectWithoutCommentairesInput
    upsert?: PostUpsertWithoutCommentairesInput
    connect?: PostWhereUniqueInput
    update?: XOR<XOR<PostUpdateToOneWithWhereWithoutCommentairesInput, PostUpdateWithoutCommentairesInput>, PostUncheckedUpdateWithoutCommentairesInput>
  }

  export type UtilisateurUpdateOneRequiredWithoutCommentairesNestedInput = {
    create?: XOR<UtilisateurCreateWithoutCommentairesInput, UtilisateurUncheckedCreateWithoutCommentairesInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutCommentairesInput
    upsert?: UtilisateurUpsertWithoutCommentairesInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutCommentairesInput, UtilisateurUpdateWithoutCommentairesInput>, UtilisateurUncheckedUpdateWithoutCommentairesInput>
  }

  export type CommentaireUpdateOneWithoutReponsesNestedInput = {
    create?: XOR<CommentaireCreateWithoutReponsesInput, CommentaireUncheckedCreateWithoutReponsesInput>
    connectOrCreate?: CommentaireCreateOrConnectWithoutReponsesInput
    upsert?: CommentaireUpsertWithoutReponsesInput
    disconnect?: CommentaireWhereInput | boolean
    delete?: CommentaireWhereInput | boolean
    connect?: CommentaireWhereUniqueInput
    update?: XOR<XOR<CommentaireUpdateToOneWithWhereWithoutReponsesInput, CommentaireUpdateWithoutReponsesInput>, CommentaireUncheckedUpdateWithoutReponsesInput>
  }

  export type CommentaireUpdateManyWithoutRepondANestedInput = {
    create?: XOR<CommentaireCreateWithoutRepondAInput, CommentaireUncheckedCreateWithoutRepondAInput> | CommentaireCreateWithoutRepondAInput[] | CommentaireUncheckedCreateWithoutRepondAInput[]
    connectOrCreate?: CommentaireCreateOrConnectWithoutRepondAInput | CommentaireCreateOrConnectWithoutRepondAInput[]
    upsert?: CommentaireUpsertWithWhereUniqueWithoutRepondAInput | CommentaireUpsertWithWhereUniqueWithoutRepondAInput[]
    createMany?: CommentaireCreateManyRepondAInputEnvelope
    set?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    disconnect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    delete?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    connect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    update?: CommentaireUpdateWithWhereUniqueWithoutRepondAInput | CommentaireUpdateWithWhereUniqueWithoutRepondAInput[]
    updateMany?: CommentaireUpdateManyWithWhereWithoutRepondAInput | CommentaireUpdateManyWithWhereWithoutRepondAInput[]
    deleteMany?: CommentaireScalarWhereInput | CommentaireScalarWhereInput[]
  }

  export type CommentaireUncheckedUpdateManyWithoutRepondANestedInput = {
    create?: XOR<CommentaireCreateWithoutRepondAInput, CommentaireUncheckedCreateWithoutRepondAInput> | CommentaireCreateWithoutRepondAInput[] | CommentaireUncheckedCreateWithoutRepondAInput[]
    connectOrCreate?: CommentaireCreateOrConnectWithoutRepondAInput | CommentaireCreateOrConnectWithoutRepondAInput[]
    upsert?: CommentaireUpsertWithWhereUniqueWithoutRepondAInput | CommentaireUpsertWithWhereUniqueWithoutRepondAInput[]
    createMany?: CommentaireCreateManyRepondAInputEnvelope
    set?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    disconnect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    delete?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    connect?: CommentaireWhereUniqueInput | CommentaireWhereUniqueInput[]
    update?: CommentaireUpdateWithWhereUniqueWithoutRepondAInput | CommentaireUpdateWithWhereUniqueWithoutRepondAInput[]
    updateMany?: CommentaireUpdateManyWithWhereWithoutRepondAInput | CommentaireUpdateManyWithWhereWithoutRepondAInput[]
    deleteMany?: CommentaireScalarWhereInput | CommentaireScalarWhereInput[]
  }

  export type PostCreateNestedOneWithoutRepartagesInput = {
    create?: XOR<PostCreateWithoutRepartagesInput, PostUncheckedCreateWithoutRepartagesInput>
    connectOrCreate?: PostCreateOrConnectWithoutRepartagesInput
    connect?: PostWhereUniqueInput
  }

  export type UtilisateurCreateNestedOneWithoutRepartagesInput = {
    create?: XOR<UtilisateurCreateWithoutRepartagesInput, UtilisateurUncheckedCreateWithoutRepartagesInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutRepartagesInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type PostUpdateOneRequiredWithoutRepartagesNestedInput = {
    create?: XOR<PostCreateWithoutRepartagesInput, PostUncheckedCreateWithoutRepartagesInput>
    connectOrCreate?: PostCreateOrConnectWithoutRepartagesInput
    upsert?: PostUpsertWithoutRepartagesInput
    connect?: PostWhereUniqueInput
    update?: XOR<XOR<PostUpdateToOneWithWhereWithoutRepartagesInput, PostUpdateWithoutRepartagesInput>, PostUncheckedUpdateWithoutRepartagesInput>
  }

  export type UtilisateurUpdateOneRequiredWithoutRepartagesNestedInput = {
    create?: XOR<UtilisateurCreateWithoutRepartagesInput, UtilisateurUncheckedCreateWithoutRepartagesInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutRepartagesInput
    upsert?: UtilisateurUpsertWithoutRepartagesInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutRepartagesInput, UtilisateurUpdateWithoutRepartagesInput>, UtilisateurUncheckedUpdateWithoutRepartagesInput>
  }

  export type UtilisateurCreateNestedOneWithoutAbonnementsInput = {
    create?: XOR<UtilisateurCreateWithoutAbonnementsInput, UtilisateurUncheckedCreateWithoutAbonnementsInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutAbonnementsInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type UtilisateurCreateNestedOneWithoutAbonnesInput = {
    create?: XOR<UtilisateurCreateWithoutAbonnesInput, UtilisateurUncheckedCreateWithoutAbonnesInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutAbonnesInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type UtilisateurUpdateOneRequiredWithoutAbonnementsNestedInput = {
    create?: XOR<UtilisateurCreateWithoutAbonnementsInput, UtilisateurUncheckedCreateWithoutAbonnementsInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutAbonnementsInput
    upsert?: UtilisateurUpsertWithoutAbonnementsInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutAbonnementsInput, UtilisateurUpdateWithoutAbonnementsInput>, UtilisateurUncheckedUpdateWithoutAbonnementsInput>
  }

  export type UtilisateurUpdateOneRequiredWithoutAbonnesNestedInput = {
    create?: XOR<UtilisateurCreateWithoutAbonnesInput, UtilisateurUncheckedCreateWithoutAbonnesInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutAbonnesInput
    upsert?: UtilisateurUpsertWithoutAbonnesInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutAbonnesInput, UtilisateurUpdateWithoutAbonnesInput>, UtilisateurUncheckedUpdateWithoutAbonnesInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type PostCreateWithoutAuteurInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    citePost?: PostCreateNestedOneWithoutCitationsInput
    citations?: PostCreateNestedManyWithoutCitePostInput
    medias?: MediaCreateNestedManyWithoutPostInput
    likes?: LikeCreateNestedManyWithoutPostInput
    commentaires?: CommentaireCreateNestedManyWithoutPostInput
    repartages?: RepostCreateNestedManyWithoutPostInput
  }

  export type PostUncheckedCreateWithoutAuteurInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    citePostId?: string | null
    citations?: PostUncheckedCreateNestedManyWithoutCitePostInput
    medias?: MediaUncheckedCreateNestedManyWithoutPostInput
    likes?: LikeUncheckedCreateNestedManyWithoutPostInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutPostInput
    repartages?: RepostUncheckedCreateNestedManyWithoutPostInput
  }

  export type PostCreateOrConnectWithoutAuteurInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutAuteurInput, PostUncheckedCreateWithoutAuteurInput>
  }

  export type PostCreateManyAuteurInputEnvelope = {
    data: PostCreateManyAuteurInput | PostCreateManyAuteurInput[]
  }

  export type LikeCreateWithoutUtilisateurInput = {
    post: PostCreateNestedOneWithoutLikesInput
  }

  export type LikeUncheckedCreateWithoutUtilisateurInput = {
    postId: string
  }

  export type LikeCreateOrConnectWithoutUtilisateurInput = {
    where: LikeWhereUniqueInput
    create: XOR<LikeCreateWithoutUtilisateurInput, LikeUncheckedCreateWithoutUtilisateurInput>
  }

  export type LikeCreateManyUtilisateurInputEnvelope = {
    data: LikeCreateManyUtilisateurInput | LikeCreateManyUtilisateurInput[]
  }

  export type CommentaireCreateWithoutAuteurInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    post: PostCreateNestedOneWithoutCommentairesInput
    repondA?: CommentaireCreateNestedOneWithoutReponsesInput
    reponses?: CommentaireCreateNestedManyWithoutRepondAInput
  }

  export type CommentaireUncheckedCreateWithoutAuteurInput = {
    id?: string
    contenu: string
    postId: string
    repondAId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    reponses?: CommentaireUncheckedCreateNestedManyWithoutRepondAInput
  }

  export type CommentaireCreateOrConnectWithoutAuteurInput = {
    where: CommentaireWhereUniqueInput
    create: XOR<CommentaireCreateWithoutAuteurInput, CommentaireUncheckedCreateWithoutAuteurInput>
  }

  export type CommentaireCreateManyAuteurInputEnvelope = {
    data: CommentaireCreateManyAuteurInput | CommentaireCreateManyAuteurInput[]
  }

  export type RepostCreateWithoutUtilisateurInput = {
    createdAt?: Date | string
    post: PostCreateNestedOneWithoutRepartagesInput
  }

  export type RepostUncheckedCreateWithoutUtilisateurInput = {
    postId: string
    createdAt?: Date | string
  }

  export type RepostCreateOrConnectWithoutUtilisateurInput = {
    where: RepostWhereUniqueInput
    create: XOR<RepostCreateWithoutUtilisateurInput, RepostUncheckedCreateWithoutUtilisateurInput>
  }

  export type RepostCreateManyUtilisateurInputEnvelope = {
    data: RepostCreateManyUtilisateurInput | RepostCreateManyUtilisateurInput[]
  }

  export type AbonnementCreateWithoutAbonneInput = {
    createdAt?: Date | string
    cible: UtilisateurCreateNestedOneWithoutAbonnesInput
  }

  export type AbonnementUncheckedCreateWithoutAbonneInput = {
    cibleId: string
    createdAt?: Date | string
  }

  export type AbonnementCreateOrConnectWithoutAbonneInput = {
    where: AbonnementWhereUniqueInput
    create: XOR<AbonnementCreateWithoutAbonneInput, AbonnementUncheckedCreateWithoutAbonneInput>
  }

  export type AbonnementCreateManyAbonneInputEnvelope = {
    data: AbonnementCreateManyAbonneInput | AbonnementCreateManyAbonneInput[]
  }

  export type AbonnementCreateWithoutCibleInput = {
    createdAt?: Date | string
    abonne: UtilisateurCreateNestedOneWithoutAbonnementsInput
  }

  export type AbonnementUncheckedCreateWithoutCibleInput = {
    abonneId: string
    createdAt?: Date | string
  }

  export type AbonnementCreateOrConnectWithoutCibleInput = {
    where: AbonnementWhereUniqueInput
    create: XOR<AbonnementCreateWithoutCibleInput, AbonnementUncheckedCreateWithoutCibleInput>
  }

  export type AbonnementCreateManyCibleInputEnvelope = {
    data: AbonnementCreateManyCibleInput | AbonnementCreateManyCibleInput[]
  }

  export type PostUpsertWithWhereUniqueWithoutAuteurInput = {
    where: PostWhereUniqueInput
    update: XOR<PostUpdateWithoutAuteurInput, PostUncheckedUpdateWithoutAuteurInput>
    create: XOR<PostCreateWithoutAuteurInput, PostUncheckedCreateWithoutAuteurInput>
  }

  export type PostUpdateWithWhereUniqueWithoutAuteurInput = {
    where: PostWhereUniqueInput
    data: XOR<PostUpdateWithoutAuteurInput, PostUncheckedUpdateWithoutAuteurInput>
  }

  export type PostUpdateManyWithWhereWithoutAuteurInput = {
    where: PostScalarWhereInput
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyWithoutAuteurInput>
  }

  export type PostScalarWhereInput = {
    AND?: PostScalarWhereInput | PostScalarWhereInput[]
    OR?: PostScalarWhereInput[]
    NOT?: PostScalarWhereInput | PostScalarWhereInput[]
    id?: StringFilter<"Post"> | string
    auteurId?: StringFilter<"Post"> | string
    contenu?: StringFilter<"Post"> | string
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    citePostId?: StringNullableFilter<"Post"> | string | null
  }

  export type LikeUpsertWithWhereUniqueWithoutUtilisateurInput = {
    where: LikeWhereUniqueInput
    update: XOR<LikeUpdateWithoutUtilisateurInput, LikeUncheckedUpdateWithoutUtilisateurInput>
    create: XOR<LikeCreateWithoutUtilisateurInput, LikeUncheckedCreateWithoutUtilisateurInput>
  }

  export type LikeUpdateWithWhereUniqueWithoutUtilisateurInput = {
    where: LikeWhereUniqueInput
    data: XOR<LikeUpdateWithoutUtilisateurInput, LikeUncheckedUpdateWithoutUtilisateurInput>
  }

  export type LikeUpdateManyWithWhereWithoutUtilisateurInput = {
    where: LikeScalarWhereInput
    data: XOR<LikeUpdateManyMutationInput, LikeUncheckedUpdateManyWithoutUtilisateurInput>
  }

  export type LikeScalarWhereInput = {
    AND?: LikeScalarWhereInput | LikeScalarWhereInput[]
    OR?: LikeScalarWhereInput[]
    NOT?: LikeScalarWhereInput | LikeScalarWhereInput[]
    postId?: StringFilter<"Like"> | string
    utilisateurId?: StringFilter<"Like"> | string
  }

  export type CommentaireUpsertWithWhereUniqueWithoutAuteurInput = {
    where: CommentaireWhereUniqueInput
    update: XOR<CommentaireUpdateWithoutAuteurInput, CommentaireUncheckedUpdateWithoutAuteurInput>
    create: XOR<CommentaireCreateWithoutAuteurInput, CommentaireUncheckedCreateWithoutAuteurInput>
  }

  export type CommentaireUpdateWithWhereUniqueWithoutAuteurInput = {
    where: CommentaireWhereUniqueInput
    data: XOR<CommentaireUpdateWithoutAuteurInput, CommentaireUncheckedUpdateWithoutAuteurInput>
  }

  export type CommentaireUpdateManyWithWhereWithoutAuteurInput = {
    where: CommentaireScalarWhereInput
    data: XOR<CommentaireUpdateManyMutationInput, CommentaireUncheckedUpdateManyWithoutAuteurInput>
  }

  export type CommentaireScalarWhereInput = {
    AND?: CommentaireScalarWhereInput | CommentaireScalarWhereInput[]
    OR?: CommentaireScalarWhereInput[]
    NOT?: CommentaireScalarWhereInput | CommentaireScalarWhereInput[]
    id?: StringFilter<"Commentaire"> | string
    contenu?: StringFilter<"Commentaire"> | string
    postId?: StringFilter<"Commentaire"> | string
    auteurId?: StringFilter<"Commentaire"> | string
    repondAId?: StringNullableFilter<"Commentaire"> | string | null
    createdAt?: DateTimeFilter<"Commentaire"> | Date | string
    updatedAt?: DateTimeFilter<"Commentaire"> | Date | string
  }

  export type RepostUpsertWithWhereUniqueWithoutUtilisateurInput = {
    where: RepostWhereUniqueInput
    update: XOR<RepostUpdateWithoutUtilisateurInput, RepostUncheckedUpdateWithoutUtilisateurInput>
    create: XOR<RepostCreateWithoutUtilisateurInput, RepostUncheckedCreateWithoutUtilisateurInput>
  }

  export type RepostUpdateWithWhereUniqueWithoutUtilisateurInput = {
    where: RepostWhereUniqueInput
    data: XOR<RepostUpdateWithoutUtilisateurInput, RepostUncheckedUpdateWithoutUtilisateurInput>
  }

  export type RepostUpdateManyWithWhereWithoutUtilisateurInput = {
    where: RepostScalarWhereInput
    data: XOR<RepostUpdateManyMutationInput, RepostUncheckedUpdateManyWithoutUtilisateurInput>
  }

  export type RepostScalarWhereInput = {
    AND?: RepostScalarWhereInput | RepostScalarWhereInput[]
    OR?: RepostScalarWhereInput[]
    NOT?: RepostScalarWhereInput | RepostScalarWhereInput[]
    postId?: StringFilter<"Repost"> | string
    utilisateurId?: StringFilter<"Repost"> | string
    createdAt?: DateTimeFilter<"Repost"> | Date | string
  }

  export type AbonnementUpsertWithWhereUniqueWithoutAbonneInput = {
    where: AbonnementWhereUniqueInput
    update: XOR<AbonnementUpdateWithoutAbonneInput, AbonnementUncheckedUpdateWithoutAbonneInput>
    create: XOR<AbonnementCreateWithoutAbonneInput, AbonnementUncheckedCreateWithoutAbonneInput>
  }

  export type AbonnementUpdateWithWhereUniqueWithoutAbonneInput = {
    where: AbonnementWhereUniqueInput
    data: XOR<AbonnementUpdateWithoutAbonneInput, AbonnementUncheckedUpdateWithoutAbonneInput>
  }

  export type AbonnementUpdateManyWithWhereWithoutAbonneInput = {
    where: AbonnementScalarWhereInput
    data: XOR<AbonnementUpdateManyMutationInput, AbonnementUncheckedUpdateManyWithoutAbonneInput>
  }

  export type AbonnementScalarWhereInput = {
    AND?: AbonnementScalarWhereInput | AbonnementScalarWhereInput[]
    OR?: AbonnementScalarWhereInput[]
    NOT?: AbonnementScalarWhereInput | AbonnementScalarWhereInput[]
    abonneId?: StringFilter<"Abonnement"> | string
    cibleId?: StringFilter<"Abonnement"> | string
    createdAt?: DateTimeFilter<"Abonnement"> | Date | string
  }

  export type AbonnementUpsertWithWhereUniqueWithoutCibleInput = {
    where: AbonnementWhereUniqueInput
    update: XOR<AbonnementUpdateWithoutCibleInput, AbonnementUncheckedUpdateWithoutCibleInput>
    create: XOR<AbonnementCreateWithoutCibleInput, AbonnementUncheckedCreateWithoutCibleInput>
  }

  export type AbonnementUpdateWithWhereUniqueWithoutCibleInput = {
    where: AbonnementWhereUniqueInput
    data: XOR<AbonnementUpdateWithoutCibleInput, AbonnementUncheckedUpdateWithoutCibleInput>
  }

  export type AbonnementUpdateManyWithWhereWithoutCibleInput = {
    where: AbonnementScalarWhereInput
    data: XOR<AbonnementUpdateManyMutationInput, AbonnementUncheckedUpdateManyWithoutCibleInput>
  }

  export type UtilisateurCreateWithoutPostsInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    likes?: LikeCreateNestedManyWithoutUtilisateurInput
    commentaires?: CommentaireCreateNestedManyWithoutAuteurInput
    repartages?: RepostCreateNestedManyWithoutUtilisateurInput
    abonnements?: AbonnementCreateNestedManyWithoutAbonneInput
    abonnes?: AbonnementCreateNestedManyWithoutCibleInput
  }

  export type UtilisateurUncheckedCreateWithoutPostsInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    likes?: LikeUncheckedCreateNestedManyWithoutUtilisateurInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutAuteurInput
    repartages?: RepostUncheckedCreateNestedManyWithoutUtilisateurInput
    abonnements?: AbonnementUncheckedCreateNestedManyWithoutAbonneInput
    abonnes?: AbonnementUncheckedCreateNestedManyWithoutCibleInput
  }

  export type UtilisateurCreateOrConnectWithoutPostsInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutPostsInput, UtilisateurUncheckedCreateWithoutPostsInput>
  }

  export type PostCreateWithoutCitationsInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    auteur: UtilisateurCreateNestedOneWithoutPostsInput
    citePost?: PostCreateNestedOneWithoutCitationsInput
    medias?: MediaCreateNestedManyWithoutPostInput
    likes?: LikeCreateNestedManyWithoutPostInput
    commentaires?: CommentaireCreateNestedManyWithoutPostInput
    repartages?: RepostCreateNestedManyWithoutPostInput
  }

  export type PostUncheckedCreateWithoutCitationsInput = {
    id?: string
    auteurId: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    citePostId?: string | null
    medias?: MediaUncheckedCreateNestedManyWithoutPostInput
    likes?: LikeUncheckedCreateNestedManyWithoutPostInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutPostInput
    repartages?: RepostUncheckedCreateNestedManyWithoutPostInput
  }

  export type PostCreateOrConnectWithoutCitationsInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutCitationsInput, PostUncheckedCreateWithoutCitationsInput>
  }

  export type PostCreateWithoutCitePostInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    auteur: UtilisateurCreateNestedOneWithoutPostsInput
    citations?: PostCreateNestedManyWithoutCitePostInput
    medias?: MediaCreateNestedManyWithoutPostInput
    likes?: LikeCreateNestedManyWithoutPostInput
    commentaires?: CommentaireCreateNestedManyWithoutPostInput
    repartages?: RepostCreateNestedManyWithoutPostInput
  }

  export type PostUncheckedCreateWithoutCitePostInput = {
    id?: string
    auteurId: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    citations?: PostUncheckedCreateNestedManyWithoutCitePostInput
    medias?: MediaUncheckedCreateNestedManyWithoutPostInput
    likes?: LikeUncheckedCreateNestedManyWithoutPostInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutPostInput
    repartages?: RepostUncheckedCreateNestedManyWithoutPostInput
  }

  export type PostCreateOrConnectWithoutCitePostInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutCitePostInput, PostUncheckedCreateWithoutCitePostInput>
  }

  export type PostCreateManyCitePostInputEnvelope = {
    data: PostCreateManyCitePostInput | PostCreateManyCitePostInput[]
  }

  export type MediaCreateWithoutPostInput = {
    id?: string
    url: string
    ordre: number
    largeur?: number | null
    hauteur?: number | null
  }

  export type MediaUncheckedCreateWithoutPostInput = {
    id?: string
    url: string
    ordre: number
    largeur?: number | null
    hauteur?: number | null
  }

  export type MediaCreateOrConnectWithoutPostInput = {
    where: MediaWhereUniqueInput
    create: XOR<MediaCreateWithoutPostInput, MediaUncheckedCreateWithoutPostInput>
  }

  export type MediaCreateManyPostInputEnvelope = {
    data: MediaCreateManyPostInput | MediaCreateManyPostInput[]
  }

  export type LikeCreateWithoutPostInput = {
    utilisateur: UtilisateurCreateNestedOneWithoutLikesInput
  }

  export type LikeUncheckedCreateWithoutPostInput = {
    utilisateurId: string
  }

  export type LikeCreateOrConnectWithoutPostInput = {
    where: LikeWhereUniqueInput
    create: XOR<LikeCreateWithoutPostInput, LikeUncheckedCreateWithoutPostInput>
  }

  export type LikeCreateManyPostInputEnvelope = {
    data: LikeCreateManyPostInput | LikeCreateManyPostInput[]
  }

  export type CommentaireCreateWithoutPostInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    auteur: UtilisateurCreateNestedOneWithoutCommentairesInput
    repondA?: CommentaireCreateNestedOneWithoutReponsesInput
    reponses?: CommentaireCreateNestedManyWithoutRepondAInput
  }

  export type CommentaireUncheckedCreateWithoutPostInput = {
    id?: string
    contenu: string
    auteurId: string
    repondAId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    reponses?: CommentaireUncheckedCreateNestedManyWithoutRepondAInput
  }

  export type CommentaireCreateOrConnectWithoutPostInput = {
    where: CommentaireWhereUniqueInput
    create: XOR<CommentaireCreateWithoutPostInput, CommentaireUncheckedCreateWithoutPostInput>
  }

  export type CommentaireCreateManyPostInputEnvelope = {
    data: CommentaireCreateManyPostInput | CommentaireCreateManyPostInput[]
  }

  export type RepostCreateWithoutPostInput = {
    createdAt?: Date | string
    utilisateur: UtilisateurCreateNestedOneWithoutRepartagesInput
  }

  export type RepostUncheckedCreateWithoutPostInput = {
    utilisateurId: string
    createdAt?: Date | string
  }

  export type RepostCreateOrConnectWithoutPostInput = {
    where: RepostWhereUniqueInput
    create: XOR<RepostCreateWithoutPostInput, RepostUncheckedCreateWithoutPostInput>
  }

  export type RepostCreateManyPostInputEnvelope = {
    data: RepostCreateManyPostInput | RepostCreateManyPostInput[]
  }

  export type UtilisateurUpsertWithoutPostsInput = {
    update: XOR<UtilisateurUpdateWithoutPostsInput, UtilisateurUncheckedUpdateWithoutPostsInput>
    create: XOR<UtilisateurCreateWithoutPostsInput, UtilisateurUncheckedCreateWithoutPostsInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutPostsInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutPostsInput, UtilisateurUncheckedUpdateWithoutPostsInput>
  }

  export type UtilisateurUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    likes?: LikeUpdateManyWithoutUtilisateurNestedInput
    commentaires?: CommentaireUpdateManyWithoutAuteurNestedInput
    repartages?: RepostUpdateManyWithoutUtilisateurNestedInput
    abonnements?: AbonnementUpdateManyWithoutAbonneNestedInput
    abonnes?: AbonnementUpdateManyWithoutCibleNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    likes?: LikeUncheckedUpdateManyWithoutUtilisateurNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutAuteurNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutUtilisateurNestedInput
    abonnements?: AbonnementUncheckedUpdateManyWithoutAbonneNestedInput
    abonnes?: AbonnementUncheckedUpdateManyWithoutCibleNestedInput
  }

  export type PostUpsertWithoutCitationsInput = {
    update: XOR<PostUpdateWithoutCitationsInput, PostUncheckedUpdateWithoutCitationsInput>
    create: XOR<PostCreateWithoutCitationsInput, PostUncheckedCreateWithoutCitationsInput>
    where?: PostWhereInput
  }

  export type PostUpdateToOneWithWhereWithoutCitationsInput = {
    where?: PostWhereInput
    data: XOR<PostUpdateWithoutCitationsInput, PostUncheckedUpdateWithoutCitationsInput>
  }

  export type PostUpdateWithoutCitationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auteur?: UtilisateurUpdateOneRequiredWithoutPostsNestedInput
    citePost?: PostUpdateOneWithoutCitationsNestedInput
    medias?: MediaUpdateManyWithoutPostNestedInput
    likes?: LikeUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUpdateManyWithoutPostNestedInput
    repartages?: RepostUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateWithoutCitationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    citePostId?: NullableStringFieldUpdateOperationsInput | string | null
    medias?: MediaUncheckedUpdateManyWithoutPostNestedInput
    likes?: LikeUncheckedUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutPostNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutPostNestedInput
  }

  export type PostUpsertWithWhereUniqueWithoutCitePostInput = {
    where: PostWhereUniqueInput
    update: XOR<PostUpdateWithoutCitePostInput, PostUncheckedUpdateWithoutCitePostInput>
    create: XOR<PostCreateWithoutCitePostInput, PostUncheckedCreateWithoutCitePostInput>
  }

  export type PostUpdateWithWhereUniqueWithoutCitePostInput = {
    where: PostWhereUniqueInput
    data: XOR<PostUpdateWithoutCitePostInput, PostUncheckedUpdateWithoutCitePostInput>
  }

  export type PostUpdateManyWithWhereWithoutCitePostInput = {
    where: PostScalarWhereInput
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyWithoutCitePostInput>
  }

  export type MediaUpsertWithWhereUniqueWithoutPostInput = {
    where: MediaWhereUniqueInput
    update: XOR<MediaUpdateWithoutPostInput, MediaUncheckedUpdateWithoutPostInput>
    create: XOR<MediaCreateWithoutPostInput, MediaUncheckedCreateWithoutPostInput>
  }

  export type MediaUpdateWithWhereUniqueWithoutPostInput = {
    where: MediaWhereUniqueInput
    data: XOR<MediaUpdateWithoutPostInput, MediaUncheckedUpdateWithoutPostInput>
  }

  export type MediaUpdateManyWithWhereWithoutPostInput = {
    where: MediaScalarWhereInput
    data: XOR<MediaUpdateManyMutationInput, MediaUncheckedUpdateManyWithoutPostInput>
  }

  export type MediaScalarWhereInput = {
    AND?: MediaScalarWhereInput | MediaScalarWhereInput[]
    OR?: MediaScalarWhereInput[]
    NOT?: MediaScalarWhereInput | MediaScalarWhereInput[]
    id?: StringFilter<"Media"> | string
    postId?: StringFilter<"Media"> | string
    url?: StringFilter<"Media"> | string
    ordre?: IntFilter<"Media"> | number
    largeur?: IntNullableFilter<"Media"> | number | null
    hauteur?: IntNullableFilter<"Media"> | number | null
  }

  export type LikeUpsertWithWhereUniqueWithoutPostInput = {
    where: LikeWhereUniqueInput
    update: XOR<LikeUpdateWithoutPostInput, LikeUncheckedUpdateWithoutPostInput>
    create: XOR<LikeCreateWithoutPostInput, LikeUncheckedCreateWithoutPostInput>
  }

  export type LikeUpdateWithWhereUniqueWithoutPostInput = {
    where: LikeWhereUniqueInput
    data: XOR<LikeUpdateWithoutPostInput, LikeUncheckedUpdateWithoutPostInput>
  }

  export type LikeUpdateManyWithWhereWithoutPostInput = {
    where: LikeScalarWhereInput
    data: XOR<LikeUpdateManyMutationInput, LikeUncheckedUpdateManyWithoutPostInput>
  }

  export type CommentaireUpsertWithWhereUniqueWithoutPostInput = {
    where: CommentaireWhereUniqueInput
    update: XOR<CommentaireUpdateWithoutPostInput, CommentaireUncheckedUpdateWithoutPostInput>
    create: XOR<CommentaireCreateWithoutPostInput, CommentaireUncheckedCreateWithoutPostInput>
  }

  export type CommentaireUpdateWithWhereUniqueWithoutPostInput = {
    where: CommentaireWhereUniqueInput
    data: XOR<CommentaireUpdateWithoutPostInput, CommentaireUncheckedUpdateWithoutPostInput>
  }

  export type CommentaireUpdateManyWithWhereWithoutPostInput = {
    where: CommentaireScalarWhereInput
    data: XOR<CommentaireUpdateManyMutationInput, CommentaireUncheckedUpdateManyWithoutPostInput>
  }

  export type RepostUpsertWithWhereUniqueWithoutPostInput = {
    where: RepostWhereUniqueInput
    update: XOR<RepostUpdateWithoutPostInput, RepostUncheckedUpdateWithoutPostInput>
    create: XOR<RepostCreateWithoutPostInput, RepostUncheckedCreateWithoutPostInput>
  }

  export type RepostUpdateWithWhereUniqueWithoutPostInput = {
    where: RepostWhereUniqueInput
    data: XOR<RepostUpdateWithoutPostInput, RepostUncheckedUpdateWithoutPostInput>
  }

  export type RepostUpdateManyWithWhereWithoutPostInput = {
    where: RepostScalarWhereInput
    data: XOR<RepostUpdateManyMutationInput, RepostUncheckedUpdateManyWithoutPostInput>
  }

  export type PostCreateWithoutMediasInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    auteur: UtilisateurCreateNestedOneWithoutPostsInput
    citePost?: PostCreateNestedOneWithoutCitationsInput
    citations?: PostCreateNestedManyWithoutCitePostInput
    likes?: LikeCreateNestedManyWithoutPostInput
    commentaires?: CommentaireCreateNestedManyWithoutPostInput
    repartages?: RepostCreateNestedManyWithoutPostInput
  }

  export type PostUncheckedCreateWithoutMediasInput = {
    id?: string
    auteurId: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    citePostId?: string | null
    citations?: PostUncheckedCreateNestedManyWithoutCitePostInput
    likes?: LikeUncheckedCreateNestedManyWithoutPostInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutPostInput
    repartages?: RepostUncheckedCreateNestedManyWithoutPostInput
  }

  export type PostCreateOrConnectWithoutMediasInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutMediasInput, PostUncheckedCreateWithoutMediasInput>
  }

  export type PostUpsertWithoutMediasInput = {
    update: XOR<PostUpdateWithoutMediasInput, PostUncheckedUpdateWithoutMediasInput>
    create: XOR<PostCreateWithoutMediasInput, PostUncheckedCreateWithoutMediasInput>
    where?: PostWhereInput
  }

  export type PostUpdateToOneWithWhereWithoutMediasInput = {
    where?: PostWhereInput
    data: XOR<PostUpdateWithoutMediasInput, PostUncheckedUpdateWithoutMediasInput>
  }

  export type PostUpdateWithoutMediasInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auteur?: UtilisateurUpdateOneRequiredWithoutPostsNestedInput
    citePost?: PostUpdateOneWithoutCitationsNestedInput
    citations?: PostUpdateManyWithoutCitePostNestedInput
    likes?: LikeUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUpdateManyWithoutPostNestedInput
    repartages?: RepostUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateWithoutMediasInput = {
    id?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    citePostId?: NullableStringFieldUpdateOperationsInput | string | null
    citations?: PostUncheckedUpdateManyWithoutCitePostNestedInput
    likes?: LikeUncheckedUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutPostNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutPostNestedInput
  }

  export type PostCreateWithoutLikesInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    auteur: UtilisateurCreateNestedOneWithoutPostsInput
    citePost?: PostCreateNestedOneWithoutCitationsInput
    citations?: PostCreateNestedManyWithoutCitePostInput
    medias?: MediaCreateNestedManyWithoutPostInput
    commentaires?: CommentaireCreateNestedManyWithoutPostInput
    repartages?: RepostCreateNestedManyWithoutPostInput
  }

  export type PostUncheckedCreateWithoutLikesInput = {
    id?: string
    auteurId: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    citePostId?: string | null
    citations?: PostUncheckedCreateNestedManyWithoutCitePostInput
    medias?: MediaUncheckedCreateNestedManyWithoutPostInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutPostInput
    repartages?: RepostUncheckedCreateNestedManyWithoutPostInput
  }

  export type PostCreateOrConnectWithoutLikesInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutLikesInput, PostUncheckedCreateWithoutLikesInput>
  }

  export type UtilisateurCreateWithoutLikesInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostCreateNestedManyWithoutAuteurInput
    commentaires?: CommentaireCreateNestedManyWithoutAuteurInput
    repartages?: RepostCreateNestedManyWithoutUtilisateurInput
    abonnements?: AbonnementCreateNestedManyWithoutAbonneInput
    abonnes?: AbonnementCreateNestedManyWithoutCibleInput
  }

  export type UtilisateurUncheckedCreateWithoutLikesInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostUncheckedCreateNestedManyWithoutAuteurInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutAuteurInput
    repartages?: RepostUncheckedCreateNestedManyWithoutUtilisateurInput
    abonnements?: AbonnementUncheckedCreateNestedManyWithoutAbonneInput
    abonnes?: AbonnementUncheckedCreateNestedManyWithoutCibleInput
  }

  export type UtilisateurCreateOrConnectWithoutLikesInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutLikesInput, UtilisateurUncheckedCreateWithoutLikesInput>
  }

  export type PostUpsertWithoutLikesInput = {
    update: XOR<PostUpdateWithoutLikesInput, PostUncheckedUpdateWithoutLikesInput>
    create: XOR<PostCreateWithoutLikesInput, PostUncheckedCreateWithoutLikesInput>
    where?: PostWhereInput
  }

  export type PostUpdateToOneWithWhereWithoutLikesInput = {
    where?: PostWhereInput
    data: XOR<PostUpdateWithoutLikesInput, PostUncheckedUpdateWithoutLikesInput>
  }

  export type PostUpdateWithoutLikesInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auteur?: UtilisateurUpdateOneRequiredWithoutPostsNestedInput
    citePost?: PostUpdateOneWithoutCitationsNestedInput
    citations?: PostUpdateManyWithoutCitePostNestedInput
    medias?: MediaUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUpdateManyWithoutPostNestedInput
    repartages?: RepostUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateWithoutLikesInput = {
    id?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    citePostId?: NullableStringFieldUpdateOperationsInput | string | null
    citations?: PostUncheckedUpdateManyWithoutCitePostNestedInput
    medias?: MediaUncheckedUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutPostNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutPostNestedInput
  }

  export type UtilisateurUpsertWithoutLikesInput = {
    update: XOR<UtilisateurUpdateWithoutLikesInput, UtilisateurUncheckedUpdateWithoutLikesInput>
    create: XOR<UtilisateurCreateWithoutLikesInput, UtilisateurUncheckedCreateWithoutLikesInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutLikesInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutLikesInput, UtilisateurUncheckedUpdateWithoutLikesInput>
  }

  export type UtilisateurUpdateWithoutLikesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUpdateManyWithoutAuteurNestedInput
    commentaires?: CommentaireUpdateManyWithoutAuteurNestedInput
    repartages?: RepostUpdateManyWithoutUtilisateurNestedInput
    abonnements?: AbonnementUpdateManyWithoutAbonneNestedInput
    abonnes?: AbonnementUpdateManyWithoutCibleNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutLikesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUncheckedUpdateManyWithoutAuteurNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutAuteurNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutUtilisateurNestedInput
    abonnements?: AbonnementUncheckedUpdateManyWithoutAbonneNestedInput
    abonnes?: AbonnementUncheckedUpdateManyWithoutCibleNestedInput
  }

  export type PostCreateWithoutCommentairesInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    auteur: UtilisateurCreateNestedOneWithoutPostsInput
    citePost?: PostCreateNestedOneWithoutCitationsInput
    citations?: PostCreateNestedManyWithoutCitePostInput
    medias?: MediaCreateNestedManyWithoutPostInput
    likes?: LikeCreateNestedManyWithoutPostInput
    repartages?: RepostCreateNestedManyWithoutPostInput
  }

  export type PostUncheckedCreateWithoutCommentairesInput = {
    id?: string
    auteurId: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    citePostId?: string | null
    citations?: PostUncheckedCreateNestedManyWithoutCitePostInput
    medias?: MediaUncheckedCreateNestedManyWithoutPostInput
    likes?: LikeUncheckedCreateNestedManyWithoutPostInput
    repartages?: RepostUncheckedCreateNestedManyWithoutPostInput
  }

  export type PostCreateOrConnectWithoutCommentairesInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutCommentairesInput, PostUncheckedCreateWithoutCommentairesInput>
  }

  export type UtilisateurCreateWithoutCommentairesInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostCreateNestedManyWithoutAuteurInput
    likes?: LikeCreateNestedManyWithoutUtilisateurInput
    repartages?: RepostCreateNestedManyWithoutUtilisateurInput
    abonnements?: AbonnementCreateNestedManyWithoutAbonneInput
    abonnes?: AbonnementCreateNestedManyWithoutCibleInput
  }

  export type UtilisateurUncheckedCreateWithoutCommentairesInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostUncheckedCreateNestedManyWithoutAuteurInput
    likes?: LikeUncheckedCreateNestedManyWithoutUtilisateurInput
    repartages?: RepostUncheckedCreateNestedManyWithoutUtilisateurInput
    abonnements?: AbonnementUncheckedCreateNestedManyWithoutAbonneInput
    abonnes?: AbonnementUncheckedCreateNestedManyWithoutCibleInput
  }

  export type UtilisateurCreateOrConnectWithoutCommentairesInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutCommentairesInput, UtilisateurUncheckedCreateWithoutCommentairesInput>
  }

  export type CommentaireCreateWithoutReponsesInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    post: PostCreateNestedOneWithoutCommentairesInput
    auteur: UtilisateurCreateNestedOneWithoutCommentairesInput
    repondA?: CommentaireCreateNestedOneWithoutReponsesInput
  }

  export type CommentaireUncheckedCreateWithoutReponsesInput = {
    id?: string
    contenu: string
    postId: string
    auteurId: string
    repondAId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommentaireCreateOrConnectWithoutReponsesInput = {
    where: CommentaireWhereUniqueInput
    create: XOR<CommentaireCreateWithoutReponsesInput, CommentaireUncheckedCreateWithoutReponsesInput>
  }

  export type CommentaireCreateWithoutRepondAInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    post: PostCreateNestedOneWithoutCommentairesInput
    auteur: UtilisateurCreateNestedOneWithoutCommentairesInput
    reponses?: CommentaireCreateNestedManyWithoutRepondAInput
  }

  export type CommentaireUncheckedCreateWithoutRepondAInput = {
    id?: string
    contenu: string
    postId: string
    auteurId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    reponses?: CommentaireUncheckedCreateNestedManyWithoutRepondAInput
  }

  export type CommentaireCreateOrConnectWithoutRepondAInput = {
    where: CommentaireWhereUniqueInput
    create: XOR<CommentaireCreateWithoutRepondAInput, CommentaireUncheckedCreateWithoutRepondAInput>
  }

  export type CommentaireCreateManyRepondAInputEnvelope = {
    data: CommentaireCreateManyRepondAInput | CommentaireCreateManyRepondAInput[]
  }

  export type PostUpsertWithoutCommentairesInput = {
    update: XOR<PostUpdateWithoutCommentairesInput, PostUncheckedUpdateWithoutCommentairesInput>
    create: XOR<PostCreateWithoutCommentairesInput, PostUncheckedCreateWithoutCommentairesInput>
    where?: PostWhereInput
  }

  export type PostUpdateToOneWithWhereWithoutCommentairesInput = {
    where?: PostWhereInput
    data: XOR<PostUpdateWithoutCommentairesInput, PostUncheckedUpdateWithoutCommentairesInput>
  }

  export type PostUpdateWithoutCommentairesInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auteur?: UtilisateurUpdateOneRequiredWithoutPostsNestedInput
    citePost?: PostUpdateOneWithoutCitationsNestedInput
    citations?: PostUpdateManyWithoutCitePostNestedInput
    medias?: MediaUpdateManyWithoutPostNestedInput
    likes?: LikeUpdateManyWithoutPostNestedInput
    repartages?: RepostUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateWithoutCommentairesInput = {
    id?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    citePostId?: NullableStringFieldUpdateOperationsInput | string | null
    citations?: PostUncheckedUpdateManyWithoutCitePostNestedInput
    medias?: MediaUncheckedUpdateManyWithoutPostNestedInput
    likes?: LikeUncheckedUpdateManyWithoutPostNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutPostNestedInput
  }

  export type UtilisateurUpsertWithoutCommentairesInput = {
    update: XOR<UtilisateurUpdateWithoutCommentairesInput, UtilisateurUncheckedUpdateWithoutCommentairesInput>
    create: XOR<UtilisateurCreateWithoutCommentairesInput, UtilisateurUncheckedCreateWithoutCommentairesInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutCommentairesInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutCommentairesInput, UtilisateurUncheckedUpdateWithoutCommentairesInput>
  }

  export type UtilisateurUpdateWithoutCommentairesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUpdateManyWithoutAuteurNestedInput
    likes?: LikeUpdateManyWithoutUtilisateurNestedInput
    repartages?: RepostUpdateManyWithoutUtilisateurNestedInput
    abonnements?: AbonnementUpdateManyWithoutAbonneNestedInput
    abonnes?: AbonnementUpdateManyWithoutCibleNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutCommentairesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUncheckedUpdateManyWithoutAuteurNestedInput
    likes?: LikeUncheckedUpdateManyWithoutUtilisateurNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutUtilisateurNestedInput
    abonnements?: AbonnementUncheckedUpdateManyWithoutAbonneNestedInput
    abonnes?: AbonnementUncheckedUpdateManyWithoutCibleNestedInput
  }

  export type CommentaireUpsertWithoutReponsesInput = {
    update: XOR<CommentaireUpdateWithoutReponsesInput, CommentaireUncheckedUpdateWithoutReponsesInput>
    create: XOR<CommentaireCreateWithoutReponsesInput, CommentaireUncheckedCreateWithoutReponsesInput>
    where?: CommentaireWhereInput
  }

  export type CommentaireUpdateToOneWithWhereWithoutReponsesInput = {
    where?: CommentaireWhereInput
    data: XOR<CommentaireUpdateWithoutReponsesInput, CommentaireUncheckedUpdateWithoutReponsesInput>
  }

  export type CommentaireUpdateWithoutReponsesInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    post?: PostUpdateOneRequiredWithoutCommentairesNestedInput
    auteur?: UtilisateurUpdateOneRequiredWithoutCommentairesNestedInput
    repondA?: CommentaireUpdateOneWithoutReponsesNestedInput
  }

  export type CommentaireUncheckedUpdateWithoutReponsesInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    repondAId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommentaireUpsertWithWhereUniqueWithoutRepondAInput = {
    where: CommentaireWhereUniqueInput
    update: XOR<CommentaireUpdateWithoutRepondAInput, CommentaireUncheckedUpdateWithoutRepondAInput>
    create: XOR<CommentaireCreateWithoutRepondAInput, CommentaireUncheckedCreateWithoutRepondAInput>
  }

  export type CommentaireUpdateWithWhereUniqueWithoutRepondAInput = {
    where: CommentaireWhereUniqueInput
    data: XOR<CommentaireUpdateWithoutRepondAInput, CommentaireUncheckedUpdateWithoutRepondAInput>
  }

  export type CommentaireUpdateManyWithWhereWithoutRepondAInput = {
    where: CommentaireScalarWhereInput
    data: XOR<CommentaireUpdateManyMutationInput, CommentaireUncheckedUpdateManyWithoutRepondAInput>
  }

  export type PostCreateWithoutRepartagesInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    auteur: UtilisateurCreateNestedOneWithoutPostsInput
    citePost?: PostCreateNestedOneWithoutCitationsInput
    citations?: PostCreateNestedManyWithoutCitePostInput
    medias?: MediaCreateNestedManyWithoutPostInput
    likes?: LikeCreateNestedManyWithoutPostInput
    commentaires?: CommentaireCreateNestedManyWithoutPostInput
  }

  export type PostUncheckedCreateWithoutRepartagesInput = {
    id?: string
    auteurId: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    citePostId?: string | null
    citations?: PostUncheckedCreateNestedManyWithoutCitePostInput
    medias?: MediaUncheckedCreateNestedManyWithoutPostInput
    likes?: LikeUncheckedCreateNestedManyWithoutPostInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutPostInput
  }

  export type PostCreateOrConnectWithoutRepartagesInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutRepartagesInput, PostUncheckedCreateWithoutRepartagesInput>
  }

  export type UtilisateurCreateWithoutRepartagesInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostCreateNestedManyWithoutAuteurInput
    likes?: LikeCreateNestedManyWithoutUtilisateurInput
    commentaires?: CommentaireCreateNestedManyWithoutAuteurInput
    abonnements?: AbonnementCreateNestedManyWithoutAbonneInput
    abonnes?: AbonnementCreateNestedManyWithoutCibleInput
  }

  export type UtilisateurUncheckedCreateWithoutRepartagesInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostUncheckedCreateNestedManyWithoutAuteurInput
    likes?: LikeUncheckedCreateNestedManyWithoutUtilisateurInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutAuteurInput
    abonnements?: AbonnementUncheckedCreateNestedManyWithoutAbonneInput
    abonnes?: AbonnementUncheckedCreateNestedManyWithoutCibleInput
  }

  export type UtilisateurCreateOrConnectWithoutRepartagesInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutRepartagesInput, UtilisateurUncheckedCreateWithoutRepartagesInput>
  }

  export type PostUpsertWithoutRepartagesInput = {
    update: XOR<PostUpdateWithoutRepartagesInput, PostUncheckedUpdateWithoutRepartagesInput>
    create: XOR<PostCreateWithoutRepartagesInput, PostUncheckedCreateWithoutRepartagesInput>
    where?: PostWhereInput
  }

  export type PostUpdateToOneWithWhereWithoutRepartagesInput = {
    where?: PostWhereInput
    data: XOR<PostUpdateWithoutRepartagesInput, PostUncheckedUpdateWithoutRepartagesInput>
  }

  export type PostUpdateWithoutRepartagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auteur?: UtilisateurUpdateOneRequiredWithoutPostsNestedInput
    citePost?: PostUpdateOneWithoutCitationsNestedInput
    citations?: PostUpdateManyWithoutCitePostNestedInput
    medias?: MediaUpdateManyWithoutPostNestedInput
    likes?: LikeUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateWithoutRepartagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    citePostId?: NullableStringFieldUpdateOperationsInput | string | null
    citations?: PostUncheckedUpdateManyWithoutCitePostNestedInput
    medias?: MediaUncheckedUpdateManyWithoutPostNestedInput
    likes?: LikeUncheckedUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutPostNestedInput
  }

  export type UtilisateurUpsertWithoutRepartagesInput = {
    update: XOR<UtilisateurUpdateWithoutRepartagesInput, UtilisateurUncheckedUpdateWithoutRepartagesInput>
    create: XOR<UtilisateurCreateWithoutRepartagesInput, UtilisateurUncheckedCreateWithoutRepartagesInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutRepartagesInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutRepartagesInput, UtilisateurUncheckedUpdateWithoutRepartagesInput>
  }

  export type UtilisateurUpdateWithoutRepartagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUpdateManyWithoutAuteurNestedInput
    likes?: LikeUpdateManyWithoutUtilisateurNestedInput
    commentaires?: CommentaireUpdateManyWithoutAuteurNestedInput
    abonnements?: AbonnementUpdateManyWithoutAbonneNestedInput
    abonnes?: AbonnementUpdateManyWithoutCibleNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutRepartagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUncheckedUpdateManyWithoutAuteurNestedInput
    likes?: LikeUncheckedUpdateManyWithoutUtilisateurNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutAuteurNestedInput
    abonnements?: AbonnementUncheckedUpdateManyWithoutAbonneNestedInput
    abonnes?: AbonnementUncheckedUpdateManyWithoutCibleNestedInput
  }

  export type UtilisateurCreateWithoutAbonnementsInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostCreateNestedManyWithoutAuteurInput
    likes?: LikeCreateNestedManyWithoutUtilisateurInput
    commentaires?: CommentaireCreateNestedManyWithoutAuteurInput
    repartages?: RepostCreateNestedManyWithoutUtilisateurInput
    abonnes?: AbonnementCreateNestedManyWithoutCibleInput
  }

  export type UtilisateurUncheckedCreateWithoutAbonnementsInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostUncheckedCreateNestedManyWithoutAuteurInput
    likes?: LikeUncheckedCreateNestedManyWithoutUtilisateurInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutAuteurInput
    repartages?: RepostUncheckedCreateNestedManyWithoutUtilisateurInput
    abonnes?: AbonnementUncheckedCreateNestedManyWithoutCibleInput
  }

  export type UtilisateurCreateOrConnectWithoutAbonnementsInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutAbonnementsInput, UtilisateurUncheckedCreateWithoutAbonnementsInput>
  }

  export type UtilisateurCreateWithoutAbonnesInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostCreateNestedManyWithoutAuteurInput
    likes?: LikeCreateNestedManyWithoutUtilisateurInput
    commentaires?: CommentaireCreateNestedManyWithoutAuteurInput
    repartages?: RepostCreateNestedManyWithoutUtilisateurInput
    abonnements?: AbonnementCreateNestedManyWithoutAbonneInput
  }

  export type UtilisateurUncheckedCreateWithoutAbonnesInput = {
    id?: string
    email: string
    pseudo: string
    prenoms: string
    nom?: string | null
    motDePasse: string
    imageProfil?: string | null
    couleur?: string
    initiales: string
    bio?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: PostUncheckedCreateNestedManyWithoutAuteurInput
    likes?: LikeUncheckedCreateNestedManyWithoutUtilisateurInput
    commentaires?: CommentaireUncheckedCreateNestedManyWithoutAuteurInput
    repartages?: RepostUncheckedCreateNestedManyWithoutUtilisateurInput
    abonnements?: AbonnementUncheckedCreateNestedManyWithoutAbonneInput
  }

  export type UtilisateurCreateOrConnectWithoutAbonnesInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutAbonnesInput, UtilisateurUncheckedCreateWithoutAbonnesInput>
  }

  export type UtilisateurUpsertWithoutAbonnementsInput = {
    update: XOR<UtilisateurUpdateWithoutAbonnementsInput, UtilisateurUncheckedUpdateWithoutAbonnementsInput>
    create: XOR<UtilisateurCreateWithoutAbonnementsInput, UtilisateurUncheckedCreateWithoutAbonnementsInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutAbonnementsInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutAbonnementsInput, UtilisateurUncheckedUpdateWithoutAbonnementsInput>
  }

  export type UtilisateurUpdateWithoutAbonnementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUpdateManyWithoutAuteurNestedInput
    likes?: LikeUpdateManyWithoutUtilisateurNestedInput
    commentaires?: CommentaireUpdateManyWithoutAuteurNestedInput
    repartages?: RepostUpdateManyWithoutUtilisateurNestedInput
    abonnes?: AbonnementUpdateManyWithoutCibleNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutAbonnementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUncheckedUpdateManyWithoutAuteurNestedInput
    likes?: LikeUncheckedUpdateManyWithoutUtilisateurNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutAuteurNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutUtilisateurNestedInput
    abonnes?: AbonnementUncheckedUpdateManyWithoutCibleNestedInput
  }

  export type UtilisateurUpsertWithoutAbonnesInput = {
    update: XOR<UtilisateurUpdateWithoutAbonnesInput, UtilisateurUncheckedUpdateWithoutAbonnesInput>
    create: XOR<UtilisateurCreateWithoutAbonnesInput, UtilisateurUncheckedCreateWithoutAbonnesInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutAbonnesInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutAbonnesInput, UtilisateurUncheckedUpdateWithoutAbonnesInput>
  }

  export type UtilisateurUpdateWithoutAbonnesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUpdateManyWithoutAuteurNestedInput
    likes?: LikeUpdateManyWithoutUtilisateurNestedInput
    commentaires?: CommentaireUpdateManyWithoutAuteurNestedInput
    repartages?: RepostUpdateManyWithoutUtilisateurNestedInput
    abonnements?: AbonnementUpdateManyWithoutAbonneNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutAbonnesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    pseudo?: StringFieldUpdateOperationsInput | string
    prenoms?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    motDePasse?: StringFieldUpdateOperationsInput | string
    imageProfil?: NullableStringFieldUpdateOperationsInput | string | null
    couleur?: StringFieldUpdateOperationsInput | string
    initiales?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: PostUncheckedUpdateManyWithoutAuteurNestedInput
    likes?: LikeUncheckedUpdateManyWithoutUtilisateurNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutAuteurNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutUtilisateurNestedInput
    abonnements?: AbonnementUncheckedUpdateManyWithoutAbonneNestedInput
  }

  export type PostCreateManyAuteurInput = {
    id?: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
    citePostId?: string | null
  }

  export type LikeCreateManyUtilisateurInput = {
    postId: string
  }

  export type CommentaireCreateManyAuteurInput = {
    id?: string
    contenu: string
    postId: string
    repondAId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RepostCreateManyUtilisateurInput = {
    postId: string
    createdAt?: Date | string
  }

  export type AbonnementCreateManyAbonneInput = {
    cibleId: string
    createdAt?: Date | string
  }

  export type AbonnementCreateManyCibleInput = {
    abonneId: string
    createdAt?: Date | string
  }

  export type PostUpdateWithoutAuteurInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    citePost?: PostUpdateOneWithoutCitationsNestedInput
    citations?: PostUpdateManyWithoutCitePostNestedInput
    medias?: MediaUpdateManyWithoutPostNestedInput
    likes?: LikeUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUpdateManyWithoutPostNestedInput
    repartages?: RepostUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateWithoutAuteurInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    citePostId?: NullableStringFieldUpdateOperationsInput | string | null
    citations?: PostUncheckedUpdateManyWithoutCitePostNestedInput
    medias?: MediaUncheckedUpdateManyWithoutPostNestedInput
    likes?: LikeUncheckedUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutPostNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateManyWithoutAuteurInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    citePostId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type LikeUpdateWithoutUtilisateurInput = {
    post?: PostUpdateOneRequiredWithoutLikesNestedInput
  }

  export type LikeUncheckedUpdateWithoutUtilisateurInput = {
    postId?: StringFieldUpdateOperationsInput | string
  }

  export type LikeUncheckedUpdateManyWithoutUtilisateurInput = {
    postId?: StringFieldUpdateOperationsInput | string
  }

  export type CommentaireUpdateWithoutAuteurInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    post?: PostUpdateOneRequiredWithoutCommentairesNestedInput
    repondA?: CommentaireUpdateOneWithoutReponsesNestedInput
    reponses?: CommentaireUpdateManyWithoutRepondANestedInput
  }

  export type CommentaireUncheckedUpdateWithoutAuteurInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    repondAId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reponses?: CommentaireUncheckedUpdateManyWithoutRepondANestedInput
  }

  export type CommentaireUncheckedUpdateManyWithoutAuteurInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    repondAId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RepostUpdateWithoutUtilisateurInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    post?: PostUpdateOneRequiredWithoutRepartagesNestedInput
  }

  export type RepostUncheckedUpdateWithoutUtilisateurInput = {
    postId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RepostUncheckedUpdateManyWithoutUtilisateurInput = {
    postId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AbonnementUpdateWithoutAbonneInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cible?: UtilisateurUpdateOneRequiredWithoutAbonnesNestedInput
  }

  export type AbonnementUncheckedUpdateWithoutAbonneInput = {
    cibleId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AbonnementUncheckedUpdateManyWithoutAbonneInput = {
    cibleId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AbonnementUpdateWithoutCibleInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    abonne?: UtilisateurUpdateOneRequiredWithoutAbonnementsNestedInput
  }

  export type AbonnementUncheckedUpdateWithoutCibleInput = {
    abonneId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AbonnementUncheckedUpdateManyWithoutCibleInput = {
    abonneId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostCreateManyCitePostInput = {
    id?: string
    auteurId: string
    contenu: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MediaCreateManyPostInput = {
    id?: string
    url: string
    ordre: number
    largeur?: number | null
    hauteur?: number | null
  }

  export type LikeCreateManyPostInput = {
    utilisateurId: string
  }

  export type CommentaireCreateManyPostInput = {
    id?: string
    contenu: string
    auteurId: string
    repondAId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RepostCreateManyPostInput = {
    utilisateurId: string
    createdAt?: Date | string
  }

  export type PostUpdateWithoutCitePostInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auteur?: UtilisateurUpdateOneRequiredWithoutPostsNestedInput
    citations?: PostUpdateManyWithoutCitePostNestedInput
    medias?: MediaUpdateManyWithoutPostNestedInput
    likes?: LikeUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUpdateManyWithoutPostNestedInput
    repartages?: RepostUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateWithoutCitePostInput = {
    id?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    citations?: PostUncheckedUpdateManyWithoutCitePostNestedInput
    medias?: MediaUncheckedUpdateManyWithoutPostNestedInput
    likes?: LikeUncheckedUpdateManyWithoutPostNestedInput
    commentaires?: CommentaireUncheckedUpdateManyWithoutPostNestedInput
    repartages?: RepostUncheckedUpdateManyWithoutPostNestedInput
  }

  export type PostUncheckedUpdateManyWithoutCitePostInput = {
    id?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MediaUpdateWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    ordre?: IntFieldUpdateOperationsInput | number
    largeur?: NullableIntFieldUpdateOperationsInput | number | null
    hauteur?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type MediaUncheckedUpdateWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    ordre?: IntFieldUpdateOperationsInput | number
    largeur?: NullableIntFieldUpdateOperationsInput | number | null
    hauteur?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type MediaUncheckedUpdateManyWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    ordre?: IntFieldUpdateOperationsInput | number
    largeur?: NullableIntFieldUpdateOperationsInput | number | null
    hauteur?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type LikeUpdateWithoutPostInput = {
    utilisateur?: UtilisateurUpdateOneRequiredWithoutLikesNestedInput
  }

  export type LikeUncheckedUpdateWithoutPostInput = {
    utilisateurId?: StringFieldUpdateOperationsInput | string
  }

  export type LikeUncheckedUpdateManyWithoutPostInput = {
    utilisateurId?: StringFieldUpdateOperationsInput | string
  }

  export type CommentaireUpdateWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auteur?: UtilisateurUpdateOneRequiredWithoutCommentairesNestedInput
    repondA?: CommentaireUpdateOneWithoutReponsesNestedInput
    reponses?: CommentaireUpdateManyWithoutRepondANestedInput
  }

  export type CommentaireUncheckedUpdateWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    repondAId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reponses?: CommentaireUncheckedUpdateManyWithoutRepondANestedInput
  }

  export type CommentaireUncheckedUpdateManyWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    repondAId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RepostUpdateWithoutPostInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateur?: UtilisateurUpdateOneRequiredWithoutRepartagesNestedInput
  }

  export type RepostUncheckedUpdateWithoutPostInput = {
    utilisateurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RepostUncheckedUpdateManyWithoutPostInput = {
    utilisateurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommentaireCreateManyRepondAInput = {
    id?: string
    contenu: string
    postId: string
    auteurId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommentaireUpdateWithoutRepondAInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    post?: PostUpdateOneRequiredWithoutCommentairesNestedInput
    auteur?: UtilisateurUpdateOneRequiredWithoutCommentairesNestedInput
    reponses?: CommentaireUpdateManyWithoutRepondANestedInput
  }

  export type CommentaireUncheckedUpdateWithoutRepondAInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reponses?: CommentaireUncheckedUpdateManyWithoutRepondANestedInput
  }

  export type CommentaireUncheckedUpdateManyWithoutRepondAInput = {
    id?: StringFieldUpdateOperationsInput | string
    contenu?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    auteurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}