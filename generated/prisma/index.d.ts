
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
 * Model Post
 * 
 */
export type Post = $Result.DefaultSelection<Prisma.$PostPayload>
/**
 * Model Account
 * 
 */
export type Account = $Result.DefaultSelection<Prisma.$AccountPayload>
/**
 * Model Session
 * 
 */
export type Session = $Result.DefaultSelection<Prisma.$SessionPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model VerificationToken
 * 
 */
export type VerificationToken = $Result.DefaultSelection<Prisma.$VerificationTokenPayload>
/**
 * Model ServiceCategory
 * 
 */
export type ServiceCategory = $Result.DefaultSelection<Prisma.$ServiceCategoryPayload>
/**
 * Model Service
 * 
 */
export type Service = $Result.DefaultSelection<Prisma.$ServicePayload>
/**
 * Model Lead
 * 
 */
export type Lead = $Result.DefaultSelection<Prisma.$LeadPayload>
/**
 * Model taxonomy_nodes
 * 
 */
export type taxonomy_nodes = $Result.DefaultSelection<Prisma.$taxonomy_nodesPayload>
/**
 * Model ConsentLog
 * 
 */
export type ConsentLog = $Result.DefaultSelection<Prisma.$ConsentLogPayload>
/**
 * Model LeadOutbox
 * 
 */
export type LeadOutbox = $Result.DefaultSelection<Prisma.$LeadOutboxPayload>
/**
 * Model SatelliteProject
 * 
 */
export type SatelliteProject = $Result.DefaultSelection<Prisma.$SatelliteProjectPayload>
/**
 * Model SatelliteEventLog
 * 
 */
export type SatelliteEventLog = $Result.DefaultSelection<Prisma.$SatelliteEventLogPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const HealthStatus: {
  ONLINE: 'ONLINE',
  DEGRADED: 'DEGRADED',
  DOWN: 'DOWN'
};

export type HealthStatus = (typeof HealthStatus)[keyof typeof HealthStatus]

}

export type HealthStatus = $Enums.HealthStatus

export const HealthStatus: typeof $Enums.HealthStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Posts
 * const posts = await prisma.post.findMany()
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
   * // Fetch zero or more Posts
   * const posts = await prisma.post.findMany()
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
   * `prisma.post`: Exposes CRUD operations for the **Post** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Posts
    * const posts = await prisma.post.findMany()
    * ```
    */
  get post(): Prisma.PostDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.account`: Exposes CRUD operations for the **Account** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Accounts
    * const accounts = await prisma.account.findMany()
    * ```
    */
  get account(): Prisma.AccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.session`: Exposes CRUD operations for the **Session** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sessions
    * const sessions = await prisma.session.findMany()
    * ```
    */
  get session(): Prisma.SessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.verificationToken`: Exposes CRUD operations for the **VerificationToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VerificationTokens
    * const verificationTokens = await prisma.verificationToken.findMany()
    * ```
    */
  get verificationToken(): Prisma.VerificationTokenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.serviceCategory`: Exposes CRUD operations for the **ServiceCategory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ServiceCategories
    * const serviceCategories = await prisma.serviceCategory.findMany()
    * ```
    */
  get serviceCategory(): Prisma.ServiceCategoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.service`: Exposes CRUD operations for the **Service** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Services
    * const services = await prisma.service.findMany()
    * ```
    */
  get service(): Prisma.ServiceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.lead`: Exposes CRUD operations for the **Lead** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Leads
    * const leads = await prisma.lead.findMany()
    * ```
    */
  get lead(): Prisma.LeadDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.taxonomy_nodes`: Exposes CRUD operations for the **taxonomy_nodes** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Taxonomy_nodes
    * const taxonomy_nodes = await prisma.taxonomy_nodes.findMany()
    * ```
    */
  get taxonomy_nodes(): Prisma.taxonomy_nodesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.consentLog`: Exposes CRUD operations for the **ConsentLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ConsentLogs
    * const consentLogs = await prisma.consentLog.findMany()
    * ```
    */
  get consentLog(): Prisma.ConsentLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.leadOutbox`: Exposes CRUD operations for the **LeadOutbox** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LeadOutboxes
    * const leadOutboxes = await prisma.leadOutbox.findMany()
    * ```
    */
  get leadOutbox(): Prisma.LeadOutboxDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.satelliteProject`: Exposes CRUD operations for the **SatelliteProject** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SatelliteProjects
    * const satelliteProjects = await prisma.satelliteProject.findMany()
    * ```
    */
  get satelliteProject(): Prisma.SatelliteProjectDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.satelliteEventLog`: Exposes CRUD operations for the **SatelliteEventLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SatelliteEventLogs
    * const satelliteEventLogs = await prisma.satelliteEventLog.findMany()
    * ```
    */
  get satelliteEventLog(): Prisma.SatelliteEventLogDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 6.19.3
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
    Post: 'Post',
    Account: 'Account',
    Session: 'Session',
    User: 'User',
    VerificationToken: 'VerificationToken',
    ServiceCategory: 'ServiceCategory',
    Service: 'Service',
    Lead: 'Lead',
    taxonomy_nodes: 'taxonomy_nodes',
    ConsentLog: 'ConsentLog',
    LeadOutbox: 'LeadOutbox',
    SatelliteProject: 'SatelliteProject',
    SatelliteEventLog: 'SatelliteEventLog'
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
      modelProps: "post" | "account" | "session" | "user" | "verificationToken" | "serviceCategory" | "service" | "lead" | "taxonomy_nodes" | "consentLog" | "leadOutbox" | "satelliteProject" | "satelliteEventLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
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
      Account: {
        payload: Prisma.$AccountPayload<ExtArgs>
        fields: Prisma.AccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          findFirst: {
            args: Prisma.AccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          findMany: {
            args: Prisma.AccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          create: {
            args: Prisma.AccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          createMany: {
            args: Prisma.AccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          delete: {
            args: Prisma.AccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          update: {
            args: Prisma.AccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          deleteMany: {
            args: Prisma.AccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>[]
          }
          upsert: {
            args: Prisma.AccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AccountPayload>
          }
          aggregate: {
            args: Prisma.AccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAccount>
          }
          groupBy: {
            args: Prisma.AccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<AccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.AccountCountArgs<ExtArgs>
            result: $Utils.Optional<AccountCountAggregateOutputType> | number
          }
        }
      }
      Session: {
        payload: Prisma.$SessionPayload<ExtArgs>
        fields: Prisma.SessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findFirst: {
            args: Prisma.SessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findMany: {
            args: Prisma.SessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          create: {
            args: Prisma.SessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          createMany: {
            args: Prisma.SessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          delete: {
            args: Prisma.SessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          update: {
            args: Prisma.SessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          deleteMany: {
            args: Prisma.SessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          upsert: {
            args: Prisma.SessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          aggregate: {
            args: Prisma.SessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSession>
          }
          groupBy: {
            args: Prisma.SessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionCountArgs<ExtArgs>
            result: $Utils.Optional<SessionCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      VerificationToken: {
        payload: Prisma.$VerificationTokenPayload<ExtArgs>
        fields: Prisma.VerificationTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VerificationTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VerificationTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          findFirst: {
            args: Prisma.VerificationTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VerificationTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          findMany: {
            args: Prisma.VerificationTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[]
          }
          create: {
            args: Prisma.VerificationTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          createMany: {
            args: Prisma.VerificationTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VerificationTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[]
          }
          delete: {
            args: Prisma.VerificationTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          update: {
            args: Prisma.VerificationTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          deleteMany: {
            args: Prisma.VerificationTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VerificationTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VerificationTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>[]
          }
          upsert: {
            args: Prisma.VerificationTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VerificationTokenPayload>
          }
          aggregate: {
            args: Prisma.VerificationTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVerificationToken>
          }
          groupBy: {
            args: Prisma.VerificationTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<VerificationTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.VerificationTokenCountArgs<ExtArgs>
            result: $Utils.Optional<VerificationTokenCountAggregateOutputType> | number
          }
        }
      }
      ServiceCategory: {
        payload: Prisma.$ServiceCategoryPayload<ExtArgs>
        fields: Prisma.ServiceCategoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ServiceCategoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCategoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ServiceCategoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCategoryPayload>
          }
          findFirst: {
            args: Prisma.ServiceCategoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCategoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ServiceCategoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCategoryPayload>
          }
          findMany: {
            args: Prisma.ServiceCategoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCategoryPayload>[]
          }
          create: {
            args: Prisma.ServiceCategoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCategoryPayload>
          }
          createMany: {
            args: Prisma.ServiceCategoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ServiceCategoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCategoryPayload>[]
          }
          delete: {
            args: Prisma.ServiceCategoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCategoryPayload>
          }
          update: {
            args: Prisma.ServiceCategoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCategoryPayload>
          }
          deleteMany: {
            args: Prisma.ServiceCategoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ServiceCategoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ServiceCategoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCategoryPayload>[]
          }
          upsert: {
            args: Prisma.ServiceCategoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServiceCategoryPayload>
          }
          aggregate: {
            args: Prisma.ServiceCategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateServiceCategory>
          }
          groupBy: {
            args: Prisma.ServiceCategoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<ServiceCategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.ServiceCategoryCountArgs<ExtArgs>
            result: $Utils.Optional<ServiceCategoryCountAggregateOutputType> | number
          }
        }
      }
      Service: {
        payload: Prisma.$ServicePayload<ExtArgs>
        fields: Prisma.ServiceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ServiceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ServiceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>
          }
          findFirst: {
            args: Prisma.ServiceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ServiceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>
          }
          findMany: {
            args: Prisma.ServiceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>[]
          }
          create: {
            args: Prisma.ServiceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>
          }
          createMany: {
            args: Prisma.ServiceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ServiceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>[]
          }
          delete: {
            args: Prisma.ServiceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>
          }
          update: {
            args: Prisma.ServiceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>
          }
          deleteMany: {
            args: Prisma.ServiceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ServiceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ServiceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>[]
          }
          upsert: {
            args: Prisma.ServiceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicePayload>
          }
          aggregate: {
            args: Prisma.ServiceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateService>
          }
          groupBy: {
            args: Prisma.ServiceGroupByArgs<ExtArgs>
            result: $Utils.Optional<ServiceGroupByOutputType>[]
          }
          count: {
            args: Prisma.ServiceCountArgs<ExtArgs>
            result: $Utils.Optional<ServiceCountAggregateOutputType> | number
          }
        }
      }
      Lead: {
        payload: Prisma.$LeadPayload<ExtArgs>
        fields: Prisma.LeadFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LeadFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LeadFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadPayload>
          }
          findFirst: {
            args: Prisma.LeadFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LeadFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadPayload>
          }
          findMany: {
            args: Prisma.LeadFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadPayload>[]
          }
          create: {
            args: Prisma.LeadCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadPayload>
          }
          createMany: {
            args: Prisma.LeadCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LeadCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadPayload>[]
          }
          delete: {
            args: Prisma.LeadDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadPayload>
          }
          update: {
            args: Prisma.LeadUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadPayload>
          }
          deleteMany: {
            args: Prisma.LeadDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LeadUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LeadUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadPayload>[]
          }
          upsert: {
            args: Prisma.LeadUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadPayload>
          }
          aggregate: {
            args: Prisma.LeadAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLead>
          }
          groupBy: {
            args: Prisma.LeadGroupByArgs<ExtArgs>
            result: $Utils.Optional<LeadGroupByOutputType>[]
          }
          count: {
            args: Prisma.LeadCountArgs<ExtArgs>
            result: $Utils.Optional<LeadCountAggregateOutputType> | number
          }
        }
      }
      taxonomy_nodes: {
        payload: Prisma.$taxonomy_nodesPayload<ExtArgs>
        fields: Prisma.taxonomy_nodesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.taxonomy_nodesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$taxonomy_nodesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.taxonomy_nodesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$taxonomy_nodesPayload>
          }
          findFirst: {
            args: Prisma.taxonomy_nodesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$taxonomy_nodesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.taxonomy_nodesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$taxonomy_nodesPayload>
          }
          findMany: {
            args: Prisma.taxonomy_nodesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$taxonomy_nodesPayload>[]
          }
          create: {
            args: Prisma.taxonomy_nodesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$taxonomy_nodesPayload>
          }
          createMany: {
            args: Prisma.taxonomy_nodesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.taxonomy_nodesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$taxonomy_nodesPayload>[]
          }
          delete: {
            args: Prisma.taxonomy_nodesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$taxonomy_nodesPayload>
          }
          update: {
            args: Prisma.taxonomy_nodesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$taxonomy_nodesPayload>
          }
          deleteMany: {
            args: Prisma.taxonomy_nodesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.taxonomy_nodesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.taxonomy_nodesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$taxonomy_nodesPayload>[]
          }
          upsert: {
            args: Prisma.taxonomy_nodesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$taxonomy_nodesPayload>
          }
          aggregate: {
            args: Prisma.Taxonomy_nodesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTaxonomy_nodes>
          }
          groupBy: {
            args: Prisma.taxonomy_nodesGroupByArgs<ExtArgs>
            result: $Utils.Optional<Taxonomy_nodesGroupByOutputType>[]
          }
          count: {
            args: Prisma.taxonomy_nodesCountArgs<ExtArgs>
            result: $Utils.Optional<Taxonomy_nodesCountAggregateOutputType> | number
          }
        }
      }
      ConsentLog: {
        payload: Prisma.$ConsentLogPayload<ExtArgs>
        fields: Prisma.ConsentLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ConsentLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ConsentLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentLogPayload>
          }
          findFirst: {
            args: Prisma.ConsentLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ConsentLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentLogPayload>
          }
          findMany: {
            args: Prisma.ConsentLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentLogPayload>[]
          }
          create: {
            args: Prisma.ConsentLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentLogPayload>
          }
          createMany: {
            args: Prisma.ConsentLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ConsentLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentLogPayload>[]
          }
          delete: {
            args: Prisma.ConsentLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentLogPayload>
          }
          update: {
            args: Prisma.ConsentLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentLogPayload>
          }
          deleteMany: {
            args: Prisma.ConsentLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ConsentLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ConsentLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentLogPayload>[]
          }
          upsert: {
            args: Prisma.ConsentLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConsentLogPayload>
          }
          aggregate: {
            args: Prisma.ConsentLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateConsentLog>
          }
          groupBy: {
            args: Prisma.ConsentLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<ConsentLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.ConsentLogCountArgs<ExtArgs>
            result: $Utils.Optional<ConsentLogCountAggregateOutputType> | number
          }
        }
      }
      LeadOutbox: {
        payload: Prisma.$LeadOutboxPayload<ExtArgs>
        fields: Prisma.LeadOutboxFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LeadOutboxFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadOutboxPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LeadOutboxFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadOutboxPayload>
          }
          findFirst: {
            args: Prisma.LeadOutboxFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadOutboxPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LeadOutboxFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadOutboxPayload>
          }
          findMany: {
            args: Prisma.LeadOutboxFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadOutboxPayload>[]
          }
          create: {
            args: Prisma.LeadOutboxCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadOutboxPayload>
          }
          createMany: {
            args: Prisma.LeadOutboxCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LeadOutboxCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadOutboxPayload>[]
          }
          delete: {
            args: Prisma.LeadOutboxDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadOutboxPayload>
          }
          update: {
            args: Prisma.LeadOutboxUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadOutboxPayload>
          }
          deleteMany: {
            args: Prisma.LeadOutboxDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LeadOutboxUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LeadOutboxUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadOutboxPayload>[]
          }
          upsert: {
            args: Prisma.LeadOutboxUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LeadOutboxPayload>
          }
          aggregate: {
            args: Prisma.LeadOutboxAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLeadOutbox>
          }
          groupBy: {
            args: Prisma.LeadOutboxGroupByArgs<ExtArgs>
            result: $Utils.Optional<LeadOutboxGroupByOutputType>[]
          }
          count: {
            args: Prisma.LeadOutboxCountArgs<ExtArgs>
            result: $Utils.Optional<LeadOutboxCountAggregateOutputType> | number
          }
        }
      }
      SatelliteProject: {
        payload: Prisma.$SatelliteProjectPayload<ExtArgs>
        fields: Prisma.SatelliteProjectFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SatelliteProjectFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteProjectPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SatelliteProjectFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteProjectPayload>
          }
          findFirst: {
            args: Prisma.SatelliteProjectFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteProjectPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SatelliteProjectFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteProjectPayload>
          }
          findMany: {
            args: Prisma.SatelliteProjectFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteProjectPayload>[]
          }
          create: {
            args: Prisma.SatelliteProjectCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteProjectPayload>
          }
          createMany: {
            args: Prisma.SatelliteProjectCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SatelliteProjectCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteProjectPayload>[]
          }
          delete: {
            args: Prisma.SatelliteProjectDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteProjectPayload>
          }
          update: {
            args: Prisma.SatelliteProjectUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteProjectPayload>
          }
          deleteMany: {
            args: Prisma.SatelliteProjectDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SatelliteProjectUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SatelliteProjectUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteProjectPayload>[]
          }
          upsert: {
            args: Prisma.SatelliteProjectUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteProjectPayload>
          }
          aggregate: {
            args: Prisma.SatelliteProjectAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSatelliteProject>
          }
          groupBy: {
            args: Prisma.SatelliteProjectGroupByArgs<ExtArgs>
            result: $Utils.Optional<SatelliteProjectGroupByOutputType>[]
          }
          count: {
            args: Prisma.SatelliteProjectCountArgs<ExtArgs>
            result: $Utils.Optional<SatelliteProjectCountAggregateOutputType> | number
          }
        }
      }
      SatelliteEventLog: {
        payload: Prisma.$SatelliteEventLogPayload<ExtArgs>
        fields: Prisma.SatelliteEventLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SatelliteEventLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteEventLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SatelliteEventLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteEventLogPayload>
          }
          findFirst: {
            args: Prisma.SatelliteEventLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteEventLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SatelliteEventLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteEventLogPayload>
          }
          findMany: {
            args: Prisma.SatelliteEventLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteEventLogPayload>[]
          }
          create: {
            args: Prisma.SatelliteEventLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteEventLogPayload>
          }
          createMany: {
            args: Prisma.SatelliteEventLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SatelliteEventLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteEventLogPayload>[]
          }
          delete: {
            args: Prisma.SatelliteEventLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteEventLogPayload>
          }
          update: {
            args: Prisma.SatelliteEventLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteEventLogPayload>
          }
          deleteMany: {
            args: Prisma.SatelliteEventLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SatelliteEventLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SatelliteEventLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteEventLogPayload>[]
          }
          upsert: {
            args: Prisma.SatelliteEventLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SatelliteEventLogPayload>
          }
          aggregate: {
            args: Prisma.SatelliteEventLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSatelliteEventLog>
          }
          groupBy: {
            args: Prisma.SatelliteEventLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<SatelliteEventLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.SatelliteEventLogCountArgs<ExtArgs>
            result: $Utils.Optional<SatelliteEventLogCountAggregateOutputType> | number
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
    post?: PostOmit
    account?: AccountOmit
    session?: SessionOmit
    user?: UserOmit
    verificationToken?: VerificationTokenOmit
    serviceCategory?: ServiceCategoryOmit
    service?: ServiceOmit
    lead?: LeadOmit
    taxonomy_nodes?: taxonomy_nodesOmit
    consentLog?: ConsentLogOmit
    leadOutbox?: LeadOutboxOmit
    satelliteProject?: SatelliteProjectOmit
    satelliteEventLog?: SatelliteEventLogOmit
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
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    accounts: number
    sessions: number
    posts: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    accounts?: boolean | UserCountOutputTypeCountAccountsArgs
    sessions?: boolean | UserCountOutputTypeCountSessionsArgs
    posts?: boolean | UserCountOutputTypeCountPostsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccountWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPostsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PostWhereInput
  }


  /**
   * Count Type ServiceCategoryCountOutputType
   */

  export type ServiceCategoryCountOutputType = {
    services: number
  }

  export type ServiceCategoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    services?: boolean | ServiceCategoryCountOutputTypeCountServicesArgs
  }

  // Custom InputTypes
  /**
   * ServiceCategoryCountOutputType without action
   */
  export type ServiceCategoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategoryCountOutputType
     */
    select?: ServiceCategoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ServiceCategoryCountOutputType without action
   */
  export type ServiceCategoryCountOutputTypeCountServicesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ServiceWhereInput
  }


  /**
   * Count Type Taxonomy_nodesCountOutputType
   */

  export type Taxonomy_nodesCountOutputType = {
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes: number
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes: number
  }

  export type Taxonomy_nodesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: boolean | Taxonomy_nodesCountOutputTypeCountOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: boolean | Taxonomy_nodesCountOutputTypeCountOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs
  }

  // Custom InputTypes
  /**
   * Taxonomy_nodesCountOutputType without action
   */
  export type Taxonomy_nodesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy_nodesCountOutputType
     */
    select?: Taxonomy_nodesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Taxonomy_nodesCountOutputType without action
   */
  export type Taxonomy_nodesCountOutputTypeCountOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: taxonomy_nodesWhereInput
  }

  /**
   * Taxonomy_nodesCountOutputType without action
   */
  export type Taxonomy_nodesCountOutputTypeCountOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: taxonomy_nodesWhereInput
  }


  /**
   * Count Type SatelliteProjectCountOutputType
   */

  export type SatelliteProjectCountOutputType = {
    events: number
  }

  export type SatelliteProjectCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    events?: boolean | SatelliteProjectCountOutputTypeCountEventsArgs
  }

  // Custom InputTypes
  /**
   * SatelliteProjectCountOutputType without action
   */
  export type SatelliteProjectCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProjectCountOutputType
     */
    select?: SatelliteProjectCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SatelliteProjectCountOutputType without action
   */
  export type SatelliteProjectCountOutputTypeCountEventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SatelliteEventLogWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Post
   */

  export type AggregatePost = {
    _count: PostCountAggregateOutputType | null
    _avg: PostAvgAggregateOutputType | null
    _sum: PostSumAggregateOutputType | null
    _min: PostMinAggregateOutputType | null
    _max: PostMaxAggregateOutputType | null
  }

  export type PostAvgAggregateOutputType = {
    id: number | null
  }

  export type PostSumAggregateOutputType = {
    id: number | null
  }

  export type PostMinAggregateOutputType = {
    id: number | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
    createdById: string | null
  }

  export type PostMaxAggregateOutputType = {
    id: number | null
    name: string | null
    createdAt: Date | null
    updatedAt: Date | null
    createdById: string | null
  }

  export type PostCountAggregateOutputType = {
    id: number
    name: number
    createdAt: number
    updatedAt: number
    createdById: number
    _all: number
  }


  export type PostAvgAggregateInputType = {
    id?: true
  }

  export type PostSumAggregateInputType = {
    id?: true
  }

  export type PostMinAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    createdById?: true
  }

  export type PostMaxAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    createdById?: true
  }

  export type PostCountAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    updatedAt?: true
    createdById?: true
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
     * Select which fields to average
    **/
    _avg?: PostAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PostSumAggregateInputType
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
    _avg?: PostAvgAggregateInputType
    _sum?: PostSumAggregateInputType
    _min?: PostMinAggregateInputType
    _max?: PostMaxAggregateInputType
  }

  export type PostGroupByOutputType = {
    id: number
    name: string
    createdAt: Date
    updatedAt: Date
    createdById: string
    _count: PostCountAggregateOutputType | null
    _avg: PostAvgAggregateOutputType | null
    _sum: PostSumAggregateOutputType | null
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
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["post"]>

  export type PostSelectScalar = {
    id?: boolean
    name?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdById?: boolean
  }

  export type PostOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "createdAt" | "updatedAt" | "createdById", ExtArgs["result"]["post"]>
  export type PostInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type PostIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type PostIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdBy?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $PostPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Post"
    objects: {
      createdBy: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      createdAt: Date
      updatedAt: Date
      createdById: string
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
    createdBy<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
    readonly id: FieldRef<"Post", 'Int'>
    readonly name: FieldRef<"Post", 'String'>
    readonly createdAt: FieldRef<"Post", 'DateTime'>
    readonly updatedAt: FieldRef<"Post", 'DateTime'>
    readonly createdById: FieldRef<"Post", 'String'>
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
    skipDuplicates?: boolean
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
    skipDuplicates?: boolean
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
   * Model Account
   */

  export type AggregateAccount = {
    _count: AccountCountAggregateOutputType | null
    _avg: AccountAvgAggregateOutputType | null
    _sum: AccountSumAggregateOutputType | null
    _min: AccountMinAggregateOutputType | null
    _max: AccountMaxAggregateOutputType | null
  }

  export type AccountAvgAggregateOutputType = {
    expires_at: number | null
    refresh_token_expires_in: number | null
  }

  export type AccountSumAggregateOutputType = {
    expires_at: number | null
    refresh_token_expires_in: number | null
  }

  export type AccountMinAggregateOutputType = {
    id: string | null
    userId: string | null
    type: string | null
    provider: string | null
    providerAccountId: string | null
    refresh_token: string | null
    access_token: string | null
    expires_at: number | null
    token_type: string | null
    scope: string | null
    id_token: string | null
    session_state: string | null
    refresh_token_expires_in: number | null
  }

  export type AccountMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    type: string | null
    provider: string | null
    providerAccountId: string | null
    refresh_token: string | null
    access_token: string | null
    expires_at: number | null
    token_type: string | null
    scope: string | null
    id_token: string | null
    session_state: string | null
    refresh_token_expires_in: number | null
  }

  export type AccountCountAggregateOutputType = {
    id: number
    userId: number
    type: number
    provider: number
    providerAccountId: number
    refresh_token: number
    access_token: number
    expires_at: number
    token_type: number
    scope: number
    id_token: number
    session_state: number
    refresh_token_expires_in: number
    _all: number
  }


  export type AccountAvgAggregateInputType = {
    expires_at?: true
    refresh_token_expires_in?: true
  }

  export type AccountSumAggregateInputType = {
    expires_at?: true
    refresh_token_expires_in?: true
  }

  export type AccountMinAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    provider?: true
    providerAccountId?: true
    refresh_token?: true
    access_token?: true
    expires_at?: true
    token_type?: true
    scope?: true
    id_token?: true
    session_state?: true
    refresh_token_expires_in?: true
  }

  export type AccountMaxAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    provider?: true
    providerAccountId?: true
    refresh_token?: true
    access_token?: true
    expires_at?: true
    token_type?: true
    scope?: true
    id_token?: true
    session_state?: true
    refresh_token_expires_in?: true
  }

  export type AccountCountAggregateInputType = {
    id?: true
    userId?: true
    type?: true
    provider?: true
    providerAccountId?: true
    refresh_token?: true
    access_token?: true
    expires_at?: true
    token_type?: true
    scope?: true
    id_token?: true
    session_state?: true
    refresh_token_expires_in?: true
    _all?: true
  }

  export type AccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Account to aggregate.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Accounts
    **/
    _count?: true | AccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AccountAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AccountSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AccountMaxAggregateInputType
  }

  export type GetAccountAggregateType<T extends AccountAggregateArgs> = {
        [P in keyof T & keyof AggregateAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAccount[P]>
      : GetScalarType<T[P], AggregateAccount[P]>
  }




  export type AccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AccountWhereInput
    orderBy?: AccountOrderByWithAggregationInput | AccountOrderByWithAggregationInput[]
    by: AccountScalarFieldEnum[] | AccountScalarFieldEnum
    having?: AccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AccountCountAggregateInputType | true
    _avg?: AccountAvgAggregateInputType
    _sum?: AccountSumAggregateInputType
    _min?: AccountMinAggregateInputType
    _max?: AccountMaxAggregateInputType
  }

  export type AccountGroupByOutputType = {
    id: string
    userId: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token: string | null
    access_token: string | null
    expires_at: number | null
    token_type: string | null
    scope: string | null
    id_token: string | null
    session_state: string | null
    refresh_token_expires_in: number | null
    _count: AccountCountAggregateOutputType | null
    _avg: AccountAvgAggregateOutputType | null
    _sum: AccountSumAggregateOutputType | null
    _min: AccountMinAggregateOutputType | null
    _max: AccountMaxAggregateOutputType | null
  }

  type GetAccountGroupByPayload<T extends AccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AccountGroupByOutputType[P]>
            : GetScalarType<T[P], AccountGroupByOutputType[P]>
        }
      >
    >


  export type AccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    refresh_token_expires_in?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    refresh_token_expires_in?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    refresh_token_expires_in?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["account"]>

  export type AccountSelectScalar = {
    id?: boolean
    userId?: boolean
    type?: boolean
    provider?: boolean
    providerAccountId?: boolean
    refresh_token?: boolean
    access_token?: boolean
    expires_at?: boolean
    token_type?: boolean
    scope?: boolean
    id_token?: boolean
    session_state?: boolean
    refresh_token_expires_in?: boolean
  }

  export type AccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "type" | "provider" | "providerAccountId" | "refresh_token" | "access_token" | "expires_at" | "token_type" | "scope" | "id_token" | "session_state" | "refresh_token_expires_in", ExtArgs["result"]["account"]>
  export type AccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $AccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Account"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      type: string
      provider: string
      providerAccountId: string
      refresh_token: string | null
      access_token: string | null
      expires_at: number | null
      token_type: string | null
      scope: string | null
      id_token: string | null
      session_state: string | null
      refresh_token_expires_in: number | null
    }, ExtArgs["result"]["account"]>
    composites: {}
  }

  type AccountGetPayload<S extends boolean | null | undefined | AccountDefaultArgs> = $Result.GetResult<Prisma.$AccountPayload, S>

  type AccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AccountCountAggregateInputType | true
    }

  export interface AccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Account'], meta: { name: 'Account' } }
    /**
     * Find zero or one Account that matches the filter.
     * @param {AccountFindUniqueArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AccountFindUniqueArgs>(args: SelectSubset<T, AccountFindUniqueArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Account that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AccountFindUniqueOrThrowArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AccountFindUniqueOrThrowArgs>(args: SelectSubset<T, AccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindFirstArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AccountFindFirstArgs>(args?: SelectSubset<T, AccountFindFirstArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Account that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindFirstOrThrowArgs} args - Arguments to find a Account
     * @example
     * // Get one Account
     * const account = await prisma.account.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AccountFindFirstOrThrowArgs>(args?: SelectSubset<T, AccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Accounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Accounts
     * const accounts = await prisma.account.findMany()
     * 
     * // Get first 10 Accounts
     * const accounts = await prisma.account.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const accountWithIdOnly = await prisma.account.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AccountFindManyArgs>(args?: SelectSubset<T, AccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Account.
     * @param {AccountCreateArgs} args - Arguments to create a Account.
     * @example
     * // Create one Account
     * const Account = await prisma.account.create({
     *   data: {
     *     // ... data to create a Account
     *   }
     * })
     * 
     */
    create<T extends AccountCreateArgs>(args: SelectSubset<T, AccountCreateArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Accounts.
     * @param {AccountCreateManyArgs} args - Arguments to create many Accounts.
     * @example
     * // Create many Accounts
     * const account = await prisma.account.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AccountCreateManyArgs>(args?: SelectSubset<T, AccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Accounts and returns the data saved in the database.
     * @param {AccountCreateManyAndReturnArgs} args - Arguments to create many Accounts.
     * @example
     * // Create many Accounts
     * const account = await prisma.account.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Accounts and only return the `id`
     * const accountWithIdOnly = await prisma.account.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AccountCreateManyAndReturnArgs>(args?: SelectSubset<T, AccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Account.
     * @param {AccountDeleteArgs} args - Arguments to delete one Account.
     * @example
     * // Delete one Account
     * const Account = await prisma.account.delete({
     *   where: {
     *     // ... filter to delete one Account
     *   }
     * })
     * 
     */
    delete<T extends AccountDeleteArgs>(args: SelectSubset<T, AccountDeleteArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Account.
     * @param {AccountUpdateArgs} args - Arguments to update one Account.
     * @example
     * // Update one Account
     * const account = await prisma.account.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AccountUpdateArgs>(args: SelectSubset<T, AccountUpdateArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Accounts.
     * @param {AccountDeleteManyArgs} args - Arguments to filter Accounts to delete.
     * @example
     * // Delete a few Accounts
     * const { count } = await prisma.account.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AccountDeleteManyArgs>(args?: SelectSubset<T, AccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Accounts
     * const account = await prisma.account.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AccountUpdateManyArgs>(args: SelectSubset<T, AccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Accounts and returns the data updated in the database.
     * @param {AccountUpdateManyAndReturnArgs} args - Arguments to update many Accounts.
     * @example
     * // Update many Accounts
     * const account = await prisma.account.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Accounts and only return the `id`
     * const accountWithIdOnly = await prisma.account.updateManyAndReturn({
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
    updateManyAndReturn<T extends AccountUpdateManyAndReturnArgs>(args: SelectSubset<T, AccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Account.
     * @param {AccountUpsertArgs} args - Arguments to update or create a Account.
     * @example
     * // Update or create a Account
     * const account = await prisma.account.upsert({
     *   create: {
     *     // ... data to create a Account
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Account we want to update
     *   }
     * })
     */
    upsert<T extends AccountUpsertArgs>(args: SelectSubset<T, AccountUpsertArgs<ExtArgs>>): Prisma__AccountClient<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountCountArgs} args - Arguments to filter Accounts to count.
     * @example
     * // Count the number of Accounts
     * const count = await prisma.account.count({
     *   where: {
     *     // ... the filter for the Accounts we want to count
     *   }
     * })
    **/
    count<T extends AccountCountArgs>(
      args?: Subset<T, AccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AccountAggregateArgs>(args: Subset<T, AccountAggregateArgs>): Prisma.PrismaPromise<GetAccountAggregateType<T>>

    /**
     * Group by Account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AccountGroupByArgs} args - Group by arguments.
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
      T extends AccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AccountGroupByArgs['orderBy'] }
        : { orderBy?: AccountGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Account model
   */
  readonly fields: AccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Account.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Account model
   */
  interface AccountFieldRefs {
    readonly id: FieldRef<"Account", 'String'>
    readonly userId: FieldRef<"Account", 'String'>
    readonly type: FieldRef<"Account", 'String'>
    readonly provider: FieldRef<"Account", 'String'>
    readonly providerAccountId: FieldRef<"Account", 'String'>
    readonly refresh_token: FieldRef<"Account", 'String'>
    readonly access_token: FieldRef<"Account", 'String'>
    readonly expires_at: FieldRef<"Account", 'Int'>
    readonly token_type: FieldRef<"Account", 'String'>
    readonly scope: FieldRef<"Account", 'String'>
    readonly id_token: FieldRef<"Account", 'String'>
    readonly session_state: FieldRef<"Account", 'String'>
    readonly refresh_token_expires_in: FieldRef<"Account", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Account findUnique
   */
  export type AccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account findUniqueOrThrow
   */
  export type AccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account findFirst
   */
  export type AccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account findFirstOrThrow
   */
  export type AccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Account to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Accounts.
     */
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account findMany
   */
  export type AccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter, which Accounts to fetch.
     */
    where?: AccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Accounts to fetch.
     */
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Accounts.
     */
    cursor?: AccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Accounts.
     */
    skip?: number
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * Account create
   */
  export type AccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The data needed to create a Account.
     */
    data: XOR<AccountCreateInput, AccountUncheckedCreateInput>
  }

  /**
   * Account createMany
   */
  export type AccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Accounts.
     */
    data: AccountCreateManyInput | AccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Account createManyAndReturn
   */
  export type AccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * The data used to create many Accounts.
     */
    data: AccountCreateManyInput | AccountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Account update
   */
  export type AccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The data needed to update a Account.
     */
    data: XOR<AccountUpdateInput, AccountUncheckedUpdateInput>
    /**
     * Choose, which Account to update.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account updateMany
   */
  export type AccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Accounts.
     */
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyInput>
    /**
     * Filter which Accounts to update
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to update.
     */
    limit?: number
  }

  /**
   * Account updateManyAndReturn
   */
  export type AccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * The data used to update Accounts.
     */
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyInput>
    /**
     * Filter which Accounts to update
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Account upsert
   */
  export type AccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * The filter to search for the Account to update in case it exists.
     */
    where: AccountWhereUniqueInput
    /**
     * In case the Account found by the `where` argument doesn't exist, create a new Account with this data.
     */
    create: XOR<AccountCreateInput, AccountUncheckedCreateInput>
    /**
     * In case the Account was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AccountUpdateInput, AccountUncheckedUpdateInput>
  }

  /**
   * Account delete
   */
  export type AccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    /**
     * Filter which Account to delete.
     */
    where: AccountWhereUniqueInput
  }

  /**
   * Account deleteMany
   */
  export type AccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Accounts to delete
     */
    where?: AccountWhereInput
    /**
     * Limit how many Accounts to delete.
     */
    limit?: number
  }

  /**
   * Account without action
   */
  export type AccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
  }


  /**
   * Model Session
   */

  export type AggregateSession = {
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  export type SessionMinAggregateOutputType = {
    id: string | null
    sessionToken: string | null
    userId: string | null
    expires: Date | null
  }

  export type SessionMaxAggregateOutputType = {
    id: string | null
    sessionToken: string | null
    userId: string | null
    expires: Date | null
  }

  export type SessionCountAggregateOutputType = {
    id: number
    sessionToken: number
    userId: number
    expires: number
    _all: number
  }


  export type SessionMinAggregateInputType = {
    id?: true
    sessionToken?: true
    userId?: true
    expires?: true
  }

  export type SessionMaxAggregateInputType = {
    id?: true
    sessionToken?: true
    userId?: true
    expires?: true
  }

  export type SessionCountAggregateInputType = {
    id?: true
    sessionToken?: true
    userId?: true
    expires?: true
    _all?: true
  }

  export type SessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Session to aggregate.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sessions
    **/
    _count?: true | SessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionMaxAggregateInputType
  }

  export type GetSessionAggregateType<T extends SessionAggregateArgs> = {
        [P in keyof T & keyof AggregateSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSession[P]>
      : GetScalarType<T[P], AggregateSession[P]>
  }




  export type SessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithAggregationInput | SessionOrderByWithAggregationInput[]
    by: SessionScalarFieldEnum[] | SessionScalarFieldEnum
    having?: SessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionCountAggregateInputType | true
    _min?: SessionMinAggregateInputType
    _max?: SessionMaxAggregateInputType
  }

  export type SessionGroupByOutputType = {
    id: string
    sessionToken: string
    userId: string
    expires: Date
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  type GetSessionGroupByPayload<T extends SessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionGroupByOutputType[P]>
            : GetScalarType<T[P], SessionGroupByOutputType[P]>
        }
      >
    >


  export type SessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectScalar = {
    id?: boolean
    sessionToken?: boolean
    userId?: boolean
    expires?: boolean
  }

  export type SessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sessionToken" | "userId" | "expires", ExtArgs["result"]["session"]>
  export type SessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $SessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Session"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      sessionToken: string
      userId: string
      expires: Date
    }, ExtArgs["result"]["session"]>
    composites: {}
  }

  type SessionGetPayload<S extends boolean | null | undefined | SessionDefaultArgs> = $Result.GetResult<Prisma.$SessionPayload, S>

  type SessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionCountAggregateInputType | true
    }

  export interface SessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Session'], meta: { name: 'Session' } }
    /**
     * Find zero or one Session that matches the filter.
     * @param {SessionFindUniqueArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionFindUniqueArgs>(args: SelectSubset<T, SessionFindUniqueArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Session that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionFindUniqueOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionFindFirstArgs>(args?: SelectSubset<T, SessionFindFirstArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sessions
     * const sessions = await prisma.session.findMany()
     * 
     * // Get first 10 Sessions
     * const sessions = await prisma.session.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionWithIdOnly = await prisma.session.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionFindManyArgs>(args?: SelectSubset<T, SessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Session.
     * @param {SessionCreateArgs} args - Arguments to create a Session.
     * @example
     * // Create one Session
     * const Session = await prisma.session.create({
     *   data: {
     *     // ... data to create a Session
     *   }
     * })
     * 
     */
    create<T extends SessionCreateArgs>(args: SelectSubset<T, SessionCreateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sessions.
     * @param {SessionCreateManyArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionCreateManyArgs>(args?: SelectSubset<T, SessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sessions and returns the data saved in the database.
     * @param {SessionCreateManyAndReturnArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Session.
     * @param {SessionDeleteArgs} args - Arguments to delete one Session.
     * @example
     * // Delete one Session
     * const Session = await prisma.session.delete({
     *   where: {
     *     // ... filter to delete one Session
     *   }
     * })
     * 
     */
    delete<T extends SessionDeleteArgs>(args: SelectSubset<T, SessionDeleteArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Session.
     * @param {SessionUpdateArgs} args - Arguments to update one Session.
     * @example
     * // Update one Session
     * const session = await prisma.session.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionUpdateArgs>(args: SelectSubset<T, SessionUpdateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sessions.
     * @param {SessionDeleteManyArgs} args - Arguments to filter Sessions to delete.
     * @example
     * // Delete a few Sessions
     * const { count } = await prisma.session.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionDeleteManyArgs>(args?: SelectSubset<T, SessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionUpdateManyArgs>(args: SelectSubset<T, SessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions and returns the data updated in the database.
     * @param {SessionUpdateManyAndReturnArgs} args - Arguments to update many Sessions.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.updateManyAndReturn({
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
    updateManyAndReturn<T extends SessionUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Session.
     * @param {SessionUpsertArgs} args - Arguments to update or create a Session.
     * @example
     * // Update or create a Session
     * const session = await prisma.session.upsert({
     *   create: {
     *     // ... data to create a Session
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Session we want to update
     *   }
     * })
     */
    upsert<T extends SessionUpsertArgs>(args: SelectSubset<T, SessionUpsertArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCountArgs} args - Arguments to filter Sessions to count.
     * @example
     * // Count the number of Sessions
     * const count = await prisma.session.count({
     *   where: {
     *     // ... the filter for the Sessions we want to count
     *   }
     * })
    **/
    count<T extends SessionCountArgs>(
      args?: Subset<T, SessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SessionAggregateArgs>(args: Subset<T, SessionAggregateArgs>): Prisma.PrismaPromise<GetSessionAggregateType<T>>

    /**
     * Group by Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionGroupByArgs} args - Group by arguments.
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
      T extends SessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionGroupByArgs['orderBy'] }
        : { orderBy?: SessionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Session model
   */
  readonly fields: SessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Session.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Session model
   */
  interface SessionFieldRefs {
    readonly id: FieldRef<"Session", 'String'>
    readonly sessionToken: FieldRef<"Session", 'String'>
    readonly userId: FieldRef<"Session", 'String'>
    readonly expires: FieldRef<"Session", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Session findUnique
   */
  export type SessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findUniqueOrThrow
   */
  export type SessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findFirst
   */
  export type SessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findFirstOrThrow
   */
  export type SessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findMany
   */
  export type SessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Sessions to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session create
   */
  export type SessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to create a Session.
     */
    data: XOR<SessionCreateInput, SessionUncheckedCreateInput>
  }

  /**
   * Session createMany
   */
  export type SessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Session createManyAndReturn
   */
  export type SessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session update
   */
  export type SessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to update a Session.
     */
    data: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
    /**
     * Choose, which Session to update.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session updateMany
   */
  export type SessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session updateManyAndReturn
   */
  export type SessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session upsert
   */
  export type SessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The filter to search for the Session to update in case it exists.
     */
    where: SessionWhereUniqueInput
    /**
     * In case the Session found by the `where` argument doesn't exist, create a new Session with this data.
     */
    create: XOR<SessionCreateInput, SessionUncheckedCreateInput>
    /**
     * In case the Session was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
  }

  /**
   * Session delete
   */
  export type SessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter which Session to delete.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session deleteMany
   */
  export type SessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sessions to delete
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to delete.
     */
    limit?: number
  }

  /**
   * Session without action
   */
  export type SessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    emailVerified: Date | null
    image: string | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    emailVerified: Date | null
    image: string | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    emailVerified: number
    image: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    emailVerified?: true
    image?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string | null
    email: string | null
    emailVerified: Date | null
    image: string | null
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
    accounts?: boolean | User$accountsArgs<ExtArgs>
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    posts?: boolean | User$postsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    emailVerified?: boolean
    image?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "emailVerified" | "image", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    accounts?: boolean | User$accountsArgs<ExtArgs>
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    posts?: boolean | User$postsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      accounts: Prisma.$AccountPayload<ExtArgs>[]
      sessions: Prisma.$SessionPayload<ExtArgs>[]
      posts: Prisma.$PostPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string | null
      email: string | null
      emailVerified: Date | null
      image: string | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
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
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    accounts<T extends User$accountsArgs<ExtArgs> = {}>(args?: Subset<T, User$accountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    sessions<T extends User$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, User$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    posts<T extends User$postsArgs<ExtArgs> = {}>(args?: Subset<T, User$postsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly emailVerified: FieldRef<"User", 'DateTime'>
    readonly image: FieldRef<"User", 'String'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data?: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.accounts
   */
  export type User$accountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Account
     */
    select?: AccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Account
     */
    omit?: AccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AccountInclude<ExtArgs> | null
    where?: AccountWhereInput
    orderBy?: AccountOrderByWithRelationInput | AccountOrderByWithRelationInput[]
    cursor?: AccountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AccountScalarFieldEnum | AccountScalarFieldEnum[]
  }

  /**
   * User.sessions
   */
  export type User$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    cursor?: SessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * User.posts
   */
  export type User$postsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model VerificationToken
   */

  export type AggregateVerificationToken = {
    _count: VerificationTokenCountAggregateOutputType | null
    _min: VerificationTokenMinAggregateOutputType | null
    _max: VerificationTokenMaxAggregateOutputType | null
  }

  export type VerificationTokenMinAggregateOutputType = {
    identifier: string | null
    token: string | null
    expires: Date | null
  }

  export type VerificationTokenMaxAggregateOutputType = {
    identifier: string | null
    token: string | null
    expires: Date | null
  }

  export type VerificationTokenCountAggregateOutputType = {
    identifier: number
    token: number
    expires: number
    _all: number
  }


  export type VerificationTokenMinAggregateInputType = {
    identifier?: true
    token?: true
    expires?: true
  }

  export type VerificationTokenMaxAggregateInputType = {
    identifier?: true
    token?: true
    expires?: true
  }

  export type VerificationTokenCountAggregateInputType = {
    identifier?: true
    token?: true
    expires?: true
    _all?: true
  }

  export type VerificationTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VerificationToken to aggregate.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VerificationTokens
    **/
    _count?: true | VerificationTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VerificationTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VerificationTokenMaxAggregateInputType
  }

  export type GetVerificationTokenAggregateType<T extends VerificationTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateVerificationToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVerificationToken[P]>
      : GetScalarType<T[P], AggregateVerificationToken[P]>
  }




  export type VerificationTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VerificationTokenWhereInput
    orderBy?: VerificationTokenOrderByWithAggregationInput | VerificationTokenOrderByWithAggregationInput[]
    by: VerificationTokenScalarFieldEnum[] | VerificationTokenScalarFieldEnum
    having?: VerificationTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VerificationTokenCountAggregateInputType | true
    _min?: VerificationTokenMinAggregateInputType
    _max?: VerificationTokenMaxAggregateInputType
  }

  export type VerificationTokenGroupByOutputType = {
    identifier: string
    token: string
    expires: Date
    _count: VerificationTokenCountAggregateOutputType | null
    _min: VerificationTokenMinAggregateOutputType | null
    _max: VerificationTokenMaxAggregateOutputType | null
  }

  type GetVerificationTokenGroupByPayload<T extends VerificationTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VerificationTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VerificationTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VerificationTokenGroupByOutputType[P]>
            : GetScalarType<T[P], VerificationTokenGroupByOutputType[P]>
        }
      >
    >


  export type VerificationTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }, ExtArgs["result"]["verificationToken"]>

  export type VerificationTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }, ExtArgs["result"]["verificationToken"]>

  export type VerificationTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }, ExtArgs["result"]["verificationToken"]>

  export type VerificationTokenSelectScalar = {
    identifier?: boolean
    token?: boolean
    expires?: boolean
  }

  export type VerificationTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"identifier" | "token" | "expires", ExtArgs["result"]["verificationToken"]>

  export type $VerificationTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VerificationToken"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      identifier: string
      token: string
      expires: Date
    }, ExtArgs["result"]["verificationToken"]>
    composites: {}
  }

  type VerificationTokenGetPayload<S extends boolean | null | undefined | VerificationTokenDefaultArgs> = $Result.GetResult<Prisma.$VerificationTokenPayload, S>

  type VerificationTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VerificationTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VerificationTokenCountAggregateInputType | true
    }

  export interface VerificationTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VerificationToken'], meta: { name: 'VerificationToken' } }
    /**
     * Find zero or one VerificationToken that matches the filter.
     * @param {VerificationTokenFindUniqueArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VerificationTokenFindUniqueArgs>(args: SelectSubset<T, VerificationTokenFindUniqueArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VerificationToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VerificationTokenFindUniqueOrThrowArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VerificationTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, VerificationTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VerificationToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenFindFirstArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VerificationTokenFindFirstArgs>(args?: SelectSubset<T, VerificationTokenFindFirstArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VerificationToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenFindFirstOrThrowArgs} args - Arguments to find a VerificationToken
     * @example
     * // Get one VerificationToken
     * const verificationToken = await prisma.verificationToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VerificationTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, VerificationTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VerificationTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VerificationTokens
     * const verificationTokens = await prisma.verificationToken.findMany()
     * 
     * // Get first 10 VerificationTokens
     * const verificationTokens = await prisma.verificationToken.findMany({ take: 10 })
     * 
     * // Only select the `identifier`
     * const verificationTokenWithIdentifierOnly = await prisma.verificationToken.findMany({ select: { identifier: true } })
     * 
     */
    findMany<T extends VerificationTokenFindManyArgs>(args?: SelectSubset<T, VerificationTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VerificationToken.
     * @param {VerificationTokenCreateArgs} args - Arguments to create a VerificationToken.
     * @example
     * // Create one VerificationToken
     * const VerificationToken = await prisma.verificationToken.create({
     *   data: {
     *     // ... data to create a VerificationToken
     *   }
     * })
     * 
     */
    create<T extends VerificationTokenCreateArgs>(args: SelectSubset<T, VerificationTokenCreateArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VerificationTokens.
     * @param {VerificationTokenCreateManyArgs} args - Arguments to create many VerificationTokens.
     * @example
     * // Create many VerificationTokens
     * const verificationToken = await prisma.verificationToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VerificationTokenCreateManyArgs>(args?: SelectSubset<T, VerificationTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VerificationTokens and returns the data saved in the database.
     * @param {VerificationTokenCreateManyAndReturnArgs} args - Arguments to create many VerificationTokens.
     * @example
     * // Create many VerificationTokens
     * const verificationToken = await prisma.verificationToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VerificationTokens and only return the `identifier`
     * const verificationTokenWithIdentifierOnly = await prisma.verificationToken.createManyAndReturn({
     *   select: { identifier: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VerificationTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, VerificationTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VerificationToken.
     * @param {VerificationTokenDeleteArgs} args - Arguments to delete one VerificationToken.
     * @example
     * // Delete one VerificationToken
     * const VerificationToken = await prisma.verificationToken.delete({
     *   where: {
     *     // ... filter to delete one VerificationToken
     *   }
     * })
     * 
     */
    delete<T extends VerificationTokenDeleteArgs>(args: SelectSubset<T, VerificationTokenDeleteArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VerificationToken.
     * @param {VerificationTokenUpdateArgs} args - Arguments to update one VerificationToken.
     * @example
     * // Update one VerificationToken
     * const verificationToken = await prisma.verificationToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VerificationTokenUpdateArgs>(args: SelectSubset<T, VerificationTokenUpdateArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VerificationTokens.
     * @param {VerificationTokenDeleteManyArgs} args - Arguments to filter VerificationTokens to delete.
     * @example
     * // Delete a few VerificationTokens
     * const { count } = await prisma.verificationToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VerificationTokenDeleteManyArgs>(args?: SelectSubset<T, VerificationTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VerificationTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VerificationTokens
     * const verificationToken = await prisma.verificationToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VerificationTokenUpdateManyArgs>(args: SelectSubset<T, VerificationTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VerificationTokens and returns the data updated in the database.
     * @param {VerificationTokenUpdateManyAndReturnArgs} args - Arguments to update many VerificationTokens.
     * @example
     * // Update many VerificationTokens
     * const verificationToken = await prisma.verificationToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VerificationTokens and only return the `identifier`
     * const verificationTokenWithIdentifierOnly = await prisma.verificationToken.updateManyAndReturn({
     *   select: { identifier: true },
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
    updateManyAndReturn<T extends VerificationTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, VerificationTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VerificationToken.
     * @param {VerificationTokenUpsertArgs} args - Arguments to update or create a VerificationToken.
     * @example
     * // Update or create a VerificationToken
     * const verificationToken = await prisma.verificationToken.upsert({
     *   create: {
     *     // ... data to create a VerificationToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VerificationToken we want to update
     *   }
     * })
     */
    upsert<T extends VerificationTokenUpsertArgs>(args: SelectSubset<T, VerificationTokenUpsertArgs<ExtArgs>>): Prisma__VerificationTokenClient<$Result.GetResult<Prisma.$VerificationTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VerificationTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenCountArgs} args - Arguments to filter VerificationTokens to count.
     * @example
     * // Count the number of VerificationTokens
     * const count = await prisma.verificationToken.count({
     *   where: {
     *     // ... the filter for the VerificationTokens we want to count
     *   }
     * })
    **/
    count<T extends VerificationTokenCountArgs>(
      args?: Subset<T, VerificationTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VerificationTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VerificationToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VerificationTokenAggregateArgs>(args: Subset<T, VerificationTokenAggregateArgs>): Prisma.PrismaPromise<GetVerificationTokenAggregateType<T>>

    /**
     * Group by VerificationToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificationTokenGroupByArgs} args - Group by arguments.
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
      T extends VerificationTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VerificationTokenGroupByArgs['orderBy'] }
        : { orderBy?: VerificationTokenGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, VerificationTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVerificationTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VerificationToken model
   */
  readonly fields: VerificationTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VerificationToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VerificationTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the VerificationToken model
   */
  interface VerificationTokenFieldRefs {
    readonly identifier: FieldRef<"VerificationToken", 'String'>
    readonly token: FieldRef<"VerificationToken", 'String'>
    readonly expires: FieldRef<"VerificationToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VerificationToken findUnique
   */
  export type VerificationTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken findUniqueOrThrow
   */
  export type VerificationTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken findFirst
   */
  export type VerificationTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VerificationTokens.
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VerificationTokens.
     */
    distinct?: VerificationTokenScalarFieldEnum | VerificationTokenScalarFieldEnum[]
  }

  /**
   * VerificationToken findFirstOrThrow
   */
  export type VerificationTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationToken to fetch.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VerificationTokens.
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VerificationTokens.
     */
    distinct?: VerificationTokenScalarFieldEnum | VerificationTokenScalarFieldEnum[]
  }

  /**
   * VerificationToken findMany
   */
  export type VerificationTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter, which VerificationTokens to fetch.
     */
    where?: VerificationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VerificationTokens to fetch.
     */
    orderBy?: VerificationTokenOrderByWithRelationInput | VerificationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VerificationTokens.
     */
    cursor?: VerificationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VerificationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VerificationTokens.
     */
    skip?: number
    distinct?: VerificationTokenScalarFieldEnum | VerificationTokenScalarFieldEnum[]
  }

  /**
   * VerificationToken create
   */
  export type VerificationTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data needed to create a VerificationToken.
     */
    data: XOR<VerificationTokenCreateInput, VerificationTokenUncheckedCreateInput>
  }

  /**
   * VerificationToken createMany
   */
  export type VerificationTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VerificationTokens.
     */
    data: VerificationTokenCreateManyInput | VerificationTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VerificationToken createManyAndReturn
   */
  export type VerificationTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data used to create many VerificationTokens.
     */
    data: VerificationTokenCreateManyInput | VerificationTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VerificationToken update
   */
  export type VerificationTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data needed to update a VerificationToken.
     */
    data: XOR<VerificationTokenUpdateInput, VerificationTokenUncheckedUpdateInput>
    /**
     * Choose, which VerificationToken to update.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken updateMany
   */
  export type VerificationTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VerificationTokens.
     */
    data: XOR<VerificationTokenUpdateManyMutationInput, VerificationTokenUncheckedUpdateManyInput>
    /**
     * Filter which VerificationTokens to update
     */
    where?: VerificationTokenWhereInput
    /**
     * Limit how many VerificationTokens to update.
     */
    limit?: number
  }

  /**
   * VerificationToken updateManyAndReturn
   */
  export type VerificationTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The data used to update VerificationTokens.
     */
    data: XOR<VerificationTokenUpdateManyMutationInput, VerificationTokenUncheckedUpdateManyInput>
    /**
     * Filter which VerificationTokens to update
     */
    where?: VerificationTokenWhereInput
    /**
     * Limit how many VerificationTokens to update.
     */
    limit?: number
  }

  /**
   * VerificationToken upsert
   */
  export type VerificationTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * The filter to search for the VerificationToken to update in case it exists.
     */
    where: VerificationTokenWhereUniqueInput
    /**
     * In case the VerificationToken found by the `where` argument doesn't exist, create a new VerificationToken with this data.
     */
    create: XOR<VerificationTokenCreateInput, VerificationTokenUncheckedCreateInput>
    /**
     * In case the VerificationToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VerificationTokenUpdateInput, VerificationTokenUncheckedUpdateInput>
  }

  /**
   * VerificationToken delete
   */
  export type VerificationTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
    /**
     * Filter which VerificationToken to delete.
     */
    where: VerificationTokenWhereUniqueInput
  }

  /**
   * VerificationToken deleteMany
   */
  export type VerificationTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VerificationTokens to delete
     */
    where?: VerificationTokenWhereInput
    /**
     * Limit how many VerificationTokens to delete.
     */
    limit?: number
  }

  /**
   * VerificationToken without action
   */
  export type VerificationTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VerificationToken
     */
    select?: VerificationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VerificationToken
     */
    omit?: VerificationTokenOmit<ExtArgs> | null
  }


  /**
   * Model ServiceCategory
   */

  export type AggregateServiceCategory = {
    _count: ServiceCategoryCountAggregateOutputType | null
    _avg: ServiceCategoryAvgAggregateOutputType | null
    _sum: ServiceCategorySumAggregateOutputType | null
    _min: ServiceCategoryMinAggregateOutputType | null
    _max: ServiceCategoryMaxAggregateOutputType | null
  }

  export type ServiceCategoryAvgAggregateOutputType = {
    order: number | null
  }

  export type ServiceCategorySumAggregateOutputType = {
    order: number | null
  }

  export type ServiceCategoryMinAggregateOutputType = {
    id: string | null
    slug: string | null
    title: string | null
    shortDesc: string | null
    fullDesc: string | null
    order: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ServiceCategoryMaxAggregateOutputType = {
    id: string | null
    slug: string | null
    title: string | null
    shortDesc: string | null
    fullDesc: string | null
    order: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ServiceCategoryCountAggregateOutputType = {
    id: number
    slug: number
    title: number
    shortDesc: number
    fullDesc: number
    order: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ServiceCategoryAvgAggregateInputType = {
    order?: true
  }

  export type ServiceCategorySumAggregateInputType = {
    order?: true
  }

  export type ServiceCategoryMinAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    shortDesc?: true
    fullDesc?: true
    order?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ServiceCategoryMaxAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    shortDesc?: true
    fullDesc?: true
    order?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ServiceCategoryCountAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    shortDesc?: true
    fullDesc?: true
    order?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ServiceCategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ServiceCategory to aggregate.
     */
    where?: ServiceCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ServiceCategories to fetch.
     */
    orderBy?: ServiceCategoryOrderByWithRelationInput | ServiceCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ServiceCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ServiceCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ServiceCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ServiceCategories
    **/
    _count?: true | ServiceCategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ServiceCategoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ServiceCategorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ServiceCategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ServiceCategoryMaxAggregateInputType
  }

  export type GetServiceCategoryAggregateType<T extends ServiceCategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateServiceCategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateServiceCategory[P]>
      : GetScalarType<T[P], AggregateServiceCategory[P]>
  }




  export type ServiceCategoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ServiceCategoryWhereInput
    orderBy?: ServiceCategoryOrderByWithAggregationInput | ServiceCategoryOrderByWithAggregationInput[]
    by: ServiceCategoryScalarFieldEnum[] | ServiceCategoryScalarFieldEnum
    having?: ServiceCategoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ServiceCategoryCountAggregateInputType | true
    _avg?: ServiceCategoryAvgAggregateInputType
    _sum?: ServiceCategorySumAggregateInputType
    _min?: ServiceCategoryMinAggregateInputType
    _max?: ServiceCategoryMaxAggregateInputType
  }

  export type ServiceCategoryGroupByOutputType = {
    id: string
    slug: string
    title: string
    shortDesc: string
    fullDesc: string
    order: number
    createdAt: Date
    updatedAt: Date
    _count: ServiceCategoryCountAggregateOutputType | null
    _avg: ServiceCategoryAvgAggregateOutputType | null
    _sum: ServiceCategorySumAggregateOutputType | null
    _min: ServiceCategoryMinAggregateOutputType | null
    _max: ServiceCategoryMaxAggregateOutputType | null
  }

  type GetServiceCategoryGroupByPayload<T extends ServiceCategoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ServiceCategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ServiceCategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ServiceCategoryGroupByOutputType[P]>
            : GetScalarType<T[P], ServiceCategoryGroupByOutputType[P]>
        }
      >
    >


  export type ServiceCategorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    title?: boolean
    shortDesc?: boolean
    fullDesc?: boolean
    order?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    services?: boolean | ServiceCategory$servicesArgs<ExtArgs>
    _count?: boolean | ServiceCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["serviceCategory"]>

  export type ServiceCategorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    title?: boolean
    shortDesc?: boolean
    fullDesc?: boolean
    order?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["serviceCategory"]>

  export type ServiceCategorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    title?: boolean
    shortDesc?: boolean
    fullDesc?: boolean
    order?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["serviceCategory"]>

  export type ServiceCategorySelectScalar = {
    id?: boolean
    slug?: boolean
    title?: boolean
    shortDesc?: boolean
    fullDesc?: boolean
    order?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ServiceCategoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "slug" | "title" | "shortDesc" | "fullDesc" | "order" | "createdAt" | "updatedAt", ExtArgs["result"]["serviceCategory"]>
  export type ServiceCategoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    services?: boolean | ServiceCategory$servicesArgs<ExtArgs>
    _count?: boolean | ServiceCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ServiceCategoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ServiceCategoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ServiceCategoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ServiceCategory"
    objects: {
      services: Prisma.$ServicePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      slug: string
      title: string
      shortDesc: string
      fullDesc: string
      order: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["serviceCategory"]>
    composites: {}
  }

  type ServiceCategoryGetPayload<S extends boolean | null | undefined | ServiceCategoryDefaultArgs> = $Result.GetResult<Prisma.$ServiceCategoryPayload, S>

  type ServiceCategoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ServiceCategoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ServiceCategoryCountAggregateInputType | true
    }

  export interface ServiceCategoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ServiceCategory'], meta: { name: 'ServiceCategory' } }
    /**
     * Find zero or one ServiceCategory that matches the filter.
     * @param {ServiceCategoryFindUniqueArgs} args - Arguments to find a ServiceCategory
     * @example
     * // Get one ServiceCategory
     * const serviceCategory = await prisma.serviceCategory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ServiceCategoryFindUniqueArgs>(args: SelectSubset<T, ServiceCategoryFindUniqueArgs<ExtArgs>>): Prisma__ServiceCategoryClient<$Result.GetResult<Prisma.$ServiceCategoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ServiceCategory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ServiceCategoryFindUniqueOrThrowArgs} args - Arguments to find a ServiceCategory
     * @example
     * // Get one ServiceCategory
     * const serviceCategory = await prisma.serviceCategory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ServiceCategoryFindUniqueOrThrowArgs>(args: SelectSubset<T, ServiceCategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ServiceCategoryClient<$Result.GetResult<Prisma.$ServiceCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ServiceCategory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCategoryFindFirstArgs} args - Arguments to find a ServiceCategory
     * @example
     * // Get one ServiceCategory
     * const serviceCategory = await prisma.serviceCategory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ServiceCategoryFindFirstArgs>(args?: SelectSubset<T, ServiceCategoryFindFirstArgs<ExtArgs>>): Prisma__ServiceCategoryClient<$Result.GetResult<Prisma.$ServiceCategoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ServiceCategory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCategoryFindFirstOrThrowArgs} args - Arguments to find a ServiceCategory
     * @example
     * // Get one ServiceCategory
     * const serviceCategory = await prisma.serviceCategory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ServiceCategoryFindFirstOrThrowArgs>(args?: SelectSubset<T, ServiceCategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__ServiceCategoryClient<$Result.GetResult<Prisma.$ServiceCategoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ServiceCategories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCategoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ServiceCategories
     * const serviceCategories = await prisma.serviceCategory.findMany()
     * 
     * // Get first 10 ServiceCategories
     * const serviceCategories = await prisma.serviceCategory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const serviceCategoryWithIdOnly = await prisma.serviceCategory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ServiceCategoryFindManyArgs>(args?: SelectSubset<T, ServiceCategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServiceCategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ServiceCategory.
     * @param {ServiceCategoryCreateArgs} args - Arguments to create a ServiceCategory.
     * @example
     * // Create one ServiceCategory
     * const ServiceCategory = await prisma.serviceCategory.create({
     *   data: {
     *     // ... data to create a ServiceCategory
     *   }
     * })
     * 
     */
    create<T extends ServiceCategoryCreateArgs>(args: SelectSubset<T, ServiceCategoryCreateArgs<ExtArgs>>): Prisma__ServiceCategoryClient<$Result.GetResult<Prisma.$ServiceCategoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ServiceCategories.
     * @param {ServiceCategoryCreateManyArgs} args - Arguments to create many ServiceCategories.
     * @example
     * // Create many ServiceCategories
     * const serviceCategory = await prisma.serviceCategory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ServiceCategoryCreateManyArgs>(args?: SelectSubset<T, ServiceCategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ServiceCategories and returns the data saved in the database.
     * @param {ServiceCategoryCreateManyAndReturnArgs} args - Arguments to create many ServiceCategories.
     * @example
     * // Create many ServiceCategories
     * const serviceCategory = await prisma.serviceCategory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ServiceCategories and only return the `id`
     * const serviceCategoryWithIdOnly = await prisma.serviceCategory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ServiceCategoryCreateManyAndReturnArgs>(args?: SelectSubset<T, ServiceCategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServiceCategoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ServiceCategory.
     * @param {ServiceCategoryDeleteArgs} args - Arguments to delete one ServiceCategory.
     * @example
     * // Delete one ServiceCategory
     * const ServiceCategory = await prisma.serviceCategory.delete({
     *   where: {
     *     // ... filter to delete one ServiceCategory
     *   }
     * })
     * 
     */
    delete<T extends ServiceCategoryDeleteArgs>(args: SelectSubset<T, ServiceCategoryDeleteArgs<ExtArgs>>): Prisma__ServiceCategoryClient<$Result.GetResult<Prisma.$ServiceCategoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ServiceCategory.
     * @param {ServiceCategoryUpdateArgs} args - Arguments to update one ServiceCategory.
     * @example
     * // Update one ServiceCategory
     * const serviceCategory = await prisma.serviceCategory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ServiceCategoryUpdateArgs>(args: SelectSubset<T, ServiceCategoryUpdateArgs<ExtArgs>>): Prisma__ServiceCategoryClient<$Result.GetResult<Prisma.$ServiceCategoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ServiceCategories.
     * @param {ServiceCategoryDeleteManyArgs} args - Arguments to filter ServiceCategories to delete.
     * @example
     * // Delete a few ServiceCategories
     * const { count } = await prisma.serviceCategory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ServiceCategoryDeleteManyArgs>(args?: SelectSubset<T, ServiceCategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ServiceCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCategoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ServiceCategories
     * const serviceCategory = await prisma.serviceCategory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ServiceCategoryUpdateManyArgs>(args: SelectSubset<T, ServiceCategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ServiceCategories and returns the data updated in the database.
     * @param {ServiceCategoryUpdateManyAndReturnArgs} args - Arguments to update many ServiceCategories.
     * @example
     * // Update many ServiceCategories
     * const serviceCategory = await prisma.serviceCategory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ServiceCategories and only return the `id`
     * const serviceCategoryWithIdOnly = await prisma.serviceCategory.updateManyAndReturn({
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
    updateManyAndReturn<T extends ServiceCategoryUpdateManyAndReturnArgs>(args: SelectSubset<T, ServiceCategoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServiceCategoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ServiceCategory.
     * @param {ServiceCategoryUpsertArgs} args - Arguments to update or create a ServiceCategory.
     * @example
     * // Update or create a ServiceCategory
     * const serviceCategory = await prisma.serviceCategory.upsert({
     *   create: {
     *     // ... data to create a ServiceCategory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ServiceCategory we want to update
     *   }
     * })
     */
    upsert<T extends ServiceCategoryUpsertArgs>(args: SelectSubset<T, ServiceCategoryUpsertArgs<ExtArgs>>): Prisma__ServiceCategoryClient<$Result.GetResult<Prisma.$ServiceCategoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ServiceCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCategoryCountArgs} args - Arguments to filter ServiceCategories to count.
     * @example
     * // Count the number of ServiceCategories
     * const count = await prisma.serviceCategory.count({
     *   where: {
     *     // ... the filter for the ServiceCategories we want to count
     *   }
     * })
    **/
    count<T extends ServiceCategoryCountArgs>(
      args?: Subset<T, ServiceCategoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ServiceCategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ServiceCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ServiceCategoryAggregateArgs>(args: Subset<T, ServiceCategoryAggregateArgs>): Prisma.PrismaPromise<GetServiceCategoryAggregateType<T>>

    /**
     * Group by ServiceCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCategoryGroupByArgs} args - Group by arguments.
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
      T extends ServiceCategoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ServiceCategoryGroupByArgs['orderBy'] }
        : { orderBy?: ServiceCategoryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ServiceCategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetServiceCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ServiceCategory model
   */
  readonly fields: ServiceCategoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ServiceCategory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ServiceCategoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    services<T extends ServiceCategory$servicesArgs<ExtArgs> = {}>(args?: Subset<T, ServiceCategory$servicesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the ServiceCategory model
   */
  interface ServiceCategoryFieldRefs {
    readonly id: FieldRef<"ServiceCategory", 'String'>
    readonly slug: FieldRef<"ServiceCategory", 'String'>
    readonly title: FieldRef<"ServiceCategory", 'String'>
    readonly shortDesc: FieldRef<"ServiceCategory", 'String'>
    readonly fullDesc: FieldRef<"ServiceCategory", 'String'>
    readonly order: FieldRef<"ServiceCategory", 'Int'>
    readonly createdAt: FieldRef<"ServiceCategory", 'DateTime'>
    readonly updatedAt: FieldRef<"ServiceCategory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ServiceCategory findUnique
   */
  export type ServiceCategoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategory
     */
    select?: ServiceCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCategory
     */
    omit?: ServiceCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCategoryInclude<ExtArgs> | null
    /**
     * Filter, which ServiceCategory to fetch.
     */
    where: ServiceCategoryWhereUniqueInput
  }

  /**
   * ServiceCategory findUniqueOrThrow
   */
  export type ServiceCategoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategory
     */
    select?: ServiceCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCategory
     */
    omit?: ServiceCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCategoryInclude<ExtArgs> | null
    /**
     * Filter, which ServiceCategory to fetch.
     */
    where: ServiceCategoryWhereUniqueInput
  }

  /**
   * ServiceCategory findFirst
   */
  export type ServiceCategoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategory
     */
    select?: ServiceCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCategory
     */
    omit?: ServiceCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCategoryInclude<ExtArgs> | null
    /**
     * Filter, which ServiceCategory to fetch.
     */
    where?: ServiceCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ServiceCategories to fetch.
     */
    orderBy?: ServiceCategoryOrderByWithRelationInput | ServiceCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ServiceCategories.
     */
    cursor?: ServiceCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ServiceCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ServiceCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ServiceCategories.
     */
    distinct?: ServiceCategoryScalarFieldEnum | ServiceCategoryScalarFieldEnum[]
  }

  /**
   * ServiceCategory findFirstOrThrow
   */
  export type ServiceCategoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategory
     */
    select?: ServiceCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCategory
     */
    omit?: ServiceCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCategoryInclude<ExtArgs> | null
    /**
     * Filter, which ServiceCategory to fetch.
     */
    where?: ServiceCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ServiceCategories to fetch.
     */
    orderBy?: ServiceCategoryOrderByWithRelationInput | ServiceCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ServiceCategories.
     */
    cursor?: ServiceCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ServiceCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ServiceCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ServiceCategories.
     */
    distinct?: ServiceCategoryScalarFieldEnum | ServiceCategoryScalarFieldEnum[]
  }

  /**
   * ServiceCategory findMany
   */
  export type ServiceCategoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategory
     */
    select?: ServiceCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCategory
     */
    omit?: ServiceCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCategoryInclude<ExtArgs> | null
    /**
     * Filter, which ServiceCategories to fetch.
     */
    where?: ServiceCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ServiceCategories to fetch.
     */
    orderBy?: ServiceCategoryOrderByWithRelationInput | ServiceCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ServiceCategories.
     */
    cursor?: ServiceCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ServiceCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ServiceCategories.
     */
    skip?: number
    distinct?: ServiceCategoryScalarFieldEnum | ServiceCategoryScalarFieldEnum[]
  }

  /**
   * ServiceCategory create
   */
  export type ServiceCategoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategory
     */
    select?: ServiceCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCategory
     */
    omit?: ServiceCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCategoryInclude<ExtArgs> | null
    /**
     * The data needed to create a ServiceCategory.
     */
    data: XOR<ServiceCategoryCreateInput, ServiceCategoryUncheckedCreateInput>
  }

  /**
   * ServiceCategory createMany
   */
  export type ServiceCategoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ServiceCategories.
     */
    data: ServiceCategoryCreateManyInput | ServiceCategoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ServiceCategory createManyAndReturn
   */
  export type ServiceCategoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategory
     */
    select?: ServiceCategorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCategory
     */
    omit?: ServiceCategoryOmit<ExtArgs> | null
    /**
     * The data used to create many ServiceCategories.
     */
    data: ServiceCategoryCreateManyInput | ServiceCategoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ServiceCategory update
   */
  export type ServiceCategoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategory
     */
    select?: ServiceCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCategory
     */
    omit?: ServiceCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCategoryInclude<ExtArgs> | null
    /**
     * The data needed to update a ServiceCategory.
     */
    data: XOR<ServiceCategoryUpdateInput, ServiceCategoryUncheckedUpdateInput>
    /**
     * Choose, which ServiceCategory to update.
     */
    where: ServiceCategoryWhereUniqueInput
  }

  /**
   * ServiceCategory updateMany
   */
  export type ServiceCategoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ServiceCategories.
     */
    data: XOR<ServiceCategoryUpdateManyMutationInput, ServiceCategoryUncheckedUpdateManyInput>
    /**
     * Filter which ServiceCategories to update
     */
    where?: ServiceCategoryWhereInput
    /**
     * Limit how many ServiceCategories to update.
     */
    limit?: number
  }

  /**
   * ServiceCategory updateManyAndReturn
   */
  export type ServiceCategoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategory
     */
    select?: ServiceCategorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCategory
     */
    omit?: ServiceCategoryOmit<ExtArgs> | null
    /**
     * The data used to update ServiceCategories.
     */
    data: XOR<ServiceCategoryUpdateManyMutationInput, ServiceCategoryUncheckedUpdateManyInput>
    /**
     * Filter which ServiceCategories to update
     */
    where?: ServiceCategoryWhereInput
    /**
     * Limit how many ServiceCategories to update.
     */
    limit?: number
  }

  /**
   * ServiceCategory upsert
   */
  export type ServiceCategoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategory
     */
    select?: ServiceCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCategory
     */
    omit?: ServiceCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCategoryInclude<ExtArgs> | null
    /**
     * The filter to search for the ServiceCategory to update in case it exists.
     */
    where: ServiceCategoryWhereUniqueInput
    /**
     * In case the ServiceCategory found by the `where` argument doesn't exist, create a new ServiceCategory with this data.
     */
    create: XOR<ServiceCategoryCreateInput, ServiceCategoryUncheckedCreateInput>
    /**
     * In case the ServiceCategory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ServiceCategoryUpdateInput, ServiceCategoryUncheckedUpdateInput>
  }

  /**
   * ServiceCategory delete
   */
  export type ServiceCategoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategory
     */
    select?: ServiceCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCategory
     */
    omit?: ServiceCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCategoryInclude<ExtArgs> | null
    /**
     * Filter which ServiceCategory to delete.
     */
    where: ServiceCategoryWhereUniqueInput
  }

  /**
   * ServiceCategory deleteMany
   */
  export type ServiceCategoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ServiceCategories to delete
     */
    where?: ServiceCategoryWhereInput
    /**
     * Limit how many ServiceCategories to delete.
     */
    limit?: number
  }

  /**
   * ServiceCategory.services
   */
  export type ServiceCategory$servicesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceInclude<ExtArgs> | null
    where?: ServiceWhereInput
    orderBy?: ServiceOrderByWithRelationInput | ServiceOrderByWithRelationInput[]
    cursor?: ServiceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ServiceScalarFieldEnum | ServiceScalarFieldEnum[]
  }

  /**
   * ServiceCategory without action
   */
  export type ServiceCategoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ServiceCategory
     */
    select?: ServiceCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ServiceCategory
     */
    omit?: ServiceCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceCategoryInclude<ExtArgs> | null
  }


  /**
   * Model Service
   */

  export type AggregateService = {
    _count: ServiceCountAggregateOutputType | null
    _avg: ServiceAvgAggregateOutputType | null
    _sum: ServiceSumAggregateOutputType | null
    _min: ServiceMinAggregateOutputType | null
    _max: ServiceMaxAggregateOutputType | null
  }

  export type ServiceAvgAggregateOutputType = {
    priceFrom: number | null
  }

  export type ServiceSumAggregateOutputType = {
    priceFrom: number | null
  }

  export type ServiceMinAggregateOutputType = {
    id: string | null
    slug: string | null
    title: string | null
    description: string | null
    fullContent: string | null
    priceFrom: number | null
    priceNote: string | null
    duration: string | null
    isPopular: boolean | null
    categoryId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ServiceMaxAggregateOutputType = {
    id: string | null
    slug: string | null
    title: string | null
    description: string | null
    fullContent: string | null
    priceFrom: number | null
    priceNote: string | null
    duration: string | null
    isPopular: boolean | null
    categoryId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ServiceCountAggregateOutputType = {
    id: number
    slug: number
    title: number
    description: number
    fullContent: number
    features: number
    priceFrom: number
    priceNote: number
    duration: number
    isPopular: number
    categoryId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ServiceAvgAggregateInputType = {
    priceFrom?: true
  }

  export type ServiceSumAggregateInputType = {
    priceFrom?: true
  }

  export type ServiceMinAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    description?: true
    fullContent?: true
    priceFrom?: true
    priceNote?: true
    duration?: true
    isPopular?: true
    categoryId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ServiceMaxAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    description?: true
    fullContent?: true
    priceFrom?: true
    priceNote?: true
    duration?: true
    isPopular?: true
    categoryId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ServiceCountAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    description?: true
    fullContent?: true
    features?: true
    priceFrom?: true
    priceNote?: true
    duration?: true
    isPopular?: true
    categoryId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ServiceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Service to aggregate.
     */
    where?: ServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Services to fetch.
     */
    orderBy?: ServiceOrderByWithRelationInput | ServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Services from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Services.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Services
    **/
    _count?: true | ServiceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ServiceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ServiceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ServiceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ServiceMaxAggregateInputType
  }

  export type GetServiceAggregateType<T extends ServiceAggregateArgs> = {
        [P in keyof T & keyof AggregateService]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateService[P]>
      : GetScalarType<T[P], AggregateService[P]>
  }




  export type ServiceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ServiceWhereInput
    orderBy?: ServiceOrderByWithAggregationInput | ServiceOrderByWithAggregationInput[]
    by: ServiceScalarFieldEnum[] | ServiceScalarFieldEnum
    having?: ServiceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ServiceCountAggregateInputType | true
    _avg?: ServiceAvgAggregateInputType
    _sum?: ServiceSumAggregateInputType
    _min?: ServiceMinAggregateInputType
    _max?: ServiceMaxAggregateInputType
  }

  export type ServiceGroupByOutputType = {
    id: string
    slug: string
    title: string
    description: string
    fullContent: string | null
    features: string[]
    priceFrom: number
    priceNote: string | null
    duration: string
    isPopular: boolean
    categoryId: string
    createdAt: Date
    updatedAt: Date
    _count: ServiceCountAggregateOutputType | null
    _avg: ServiceAvgAggregateOutputType | null
    _sum: ServiceSumAggregateOutputType | null
    _min: ServiceMinAggregateOutputType | null
    _max: ServiceMaxAggregateOutputType | null
  }

  type GetServiceGroupByPayload<T extends ServiceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ServiceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ServiceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ServiceGroupByOutputType[P]>
            : GetScalarType<T[P], ServiceGroupByOutputType[P]>
        }
      >
    >


  export type ServiceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    title?: boolean
    description?: boolean
    fullContent?: boolean
    features?: boolean
    priceFrom?: boolean
    priceNote?: boolean
    duration?: boolean
    isPopular?: boolean
    categoryId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    category?: boolean | ServiceCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["service"]>

  export type ServiceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    title?: boolean
    description?: boolean
    fullContent?: boolean
    features?: boolean
    priceFrom?: boolean
    priceNote?: boolean
    duration?: boolean
    isPopular?: boolean
    categoryId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    category?: boolean | ServiceCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["service"]>

  export type ServiceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    title?: boolean
    description?: boolean
    fullContent?: boolean
    features?: boolean
    priceFrom?: boolean
    priceNote?: boolean
    duration?: boolean
    isPopular?: boolean
    categoryId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    category?: boolean | ServiceCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["service"]>

  export type ServiceSelectScalar = {
    id?: boolean
    slug?: boolean
    title?: boolean
    description?: boolean
    fullContent?: boolean
    features?: boolean
    priceFrom?: boolean
    priceNote?: boolean
    duration?: boolean
    isPopular?: boolean
    categoryId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ServiceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "slug" | "title" | "description" | "fullContent" | "features" | "priceFrom" | "priceNote" | "duration" | "isPopular" | "categoryId" | "createdAt" | "updatedAt", ExtArgs["result"]["service"]>
  export type ServiceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | ServiceCategoryDefaultArgs<ExtArgs>
  }
  export type ServiceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | ServiceCategoryDefaultArgs<ExtArgs>
  }
  export type ServiceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | ServiceCategoryDefaultArgs<ExtArgs>
  }

  export type $ServicePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Service"
    objects: {
      category: Prisma.$ServiceCategoryPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      slug: string
      title: string
      description: string
      fullContent: string | null
      features: string[]
      priceFrom: number
      priceNote: string | null
      duration: string
      isPopular: boolean
      categoryId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["service"]>
    composites: {}
  }

  type ServiceGetPayload<S extends boolean | null | undefined | ServiceDefaultArgs> = $Result.GetResult<Prisma.$ServicePayload, S>

  type ServiceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ServiceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ServiceCountAggregateInputType | true
    }

  export interface ServiceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Service'], meta: { name: 'Service' } }
    /**
     * Find zero or one Service that matches the filter.
     * @param {ServiceFindUniqueArgs} args - Arguments to find a Service
     * @example
     * // Get one Service
     * const service = await prisma.service.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ServiceFindUniqueArgs>(args: SelectSubset<T, ServiceFindUniqueArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Service that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ServiceFindUniqueOrThrowArgs} args - Arguments to find a Service
     * @example
     * // Get one Service
     * const service = await prisma.service.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ServiceFindUniqueOrThrowArgs>(args: SelectSubset<T, ServiceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Service that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceFindFirstArgs} args - Arguments to find a Service
     * @example
     * // Get one Service
     * const service = await prisma.service.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ServiceFindFirstArgs>(args?: SelectSubset<T, ServiceFindFirstArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Service that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceFindFirstOrThrowArgs} args - Arguments to find a Service
     * @example
     * // Get one Service
     * const service = await prisma.service.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ServiceFindFirstOrThrowArgs>(args?: SelectSubset<T, ServiceFindFirstOrThrowArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Services that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Services
     * const services = await prisma.service.findMany()
     * 
     * // Get first 10 Services
     * const services = await prisma.service.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const serviceWithIdOnly = await prisma.service.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ServiceFindManyArgs>(args?: SelectSubset<T, ServiceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Service.
     * @param {ServiceCreateArgs} args - Arguments to create a Service.
     * @example
     * // Create one Service
     * const Service = await prisma.service.create({
     *   data: {
     *     // ... data to create a Service
     *   }
     * })
     * 
     */
    create<T extends ServiceCreateArgs>(args: SelectSubset<T, ServiceCreateArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Services.
     * @param {ServiceCreateManyArgs} args - Arguments to create many Services.
     * @example
     * // Create many Services
     * const service = await prisma.service.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ServiceCreateManyArgs>(args?: SelectSubset<T, ServiceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Services and returns the data saved in the database.
     * @param {ServiceCreateManyAndReturnArgs} args - Arguments to create many Services.
     * @example
     * // Create many Services
     * const service = await prisma.service.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Services and only return the `id`
     * const serviceWithIdOnly = await prisma.service.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ServiceCreateManyAndReturnArgs>(args?: SelectSubset<T, ServiceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Service.
     * @param {ServiceDeleteArgs} args - Arguments to delete one Service.
     * @example
     * // Delete one Service
     * const Service = await prisma.service.delete({
     *   where: {
     *     // ... filter to delete one Service
     *   }
     * })
     * 
     */
    delete<T extends ServiceDeleteArgs>(args: SelectSubset<T, ServiceDeleteArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Service.
     * @param {ServiceUpdateArgs} args - Arguments to update one Service.
     * @example
     * // Update one Service
     * const service = await prisma.service.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ServiceUpdateArgs>(args: SelectSubset<T, ServiceUpdateArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Services.
     * @param {ServiceDeleteManyArgs} args - Arguments to filter Services to delete.
     * @example
     * // Delete a few Services
     * const { count } = await prisma.service.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ServiceDeleteManyArgs>(args?: SelectSubset<T, ServiceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Services.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Services
     * const service = await prisma.service.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ServiceUpdateManyArgs>(args: SelectSubset<T, ServiceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Services and returns the data updated in the database.
     * @param {ServiceUpdateManyAndReturnArgs} args - Arguments to update many Services.
     * @example
     * // Update many Services
     * const service = await prisma.service.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Services and only return the `id`
     * const serviceWithIdOnly = await prisma.service.updateManyAndReturn({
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
    updateManyAndReturn<T extends ServiceUpdateManyAndReturnArgs>(args: SelectSubset<T, ServiceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Service.
     * @param {ServiceUpsertArgs} args - Arguments to update or create a Service.
     * @example
     * // Update or create a Service
     * const service = await prisma.service.upsert({
     *   create: {
     *     // ... data to create a Service
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Service we want to update
     *   }
     * })
     */
    upsert<T extends ServiceUpsertArgs>(args: SelectSubset<T, ServiceUpsertArgs<ExtArgs>>): Prisma__ServiceClient<$Result.GetResult<Prisma.$ServicePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Services.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceCountArgs} args - Arguments to filter Services to count.
     * @example
     * // Count the number of Services
     * const count = await prisma.service.count({
     *   where: {
     *     // ... the filter for the Services we want to count
     *   }
     * })
    **/
    count<T extends ServiceCountArgs>(
      args?: Subset<T, ServiceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ServiceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Service.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ServiceAggregateArgs>(args: Subset<T, ServiceAggregateArgs>): Prisma.PrismaPromise<GetServiceAggregateType<T>>

    /**
     * Group by Service.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServiceGroupByArgs} args - Group by arguments.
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
      T extends ServiceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ServiceGroupByArgs['orderBy'] }
        : { orderBy?: ServiceGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ServiceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetServiceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Service model
   */
  readonly fields: ServiceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Service.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ServiceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    category<T extends ServiceCategoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ServiceCategoryDefaultArgs<ExtArgs>>): Prisma__ServiceCategoryClient<$Result.GetResult<Prisma.$ServiceCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Service model
   */
  interface ServiceFieldRefs {
    readonly id: FieldRef<"Service", 'String'>
    readonly slug: FieldRef<"Service", 'String'>
    readonly title: FieldRef<"Service", 'String'>
    readonly description: FieldRef<"Service", 'String'>
    readonly fullContent: FieldRef<"Service", 'String'>
    readonly features: FieldRef<"Service", 'String[]'>
    readonly priceFrom: FieldRef<"Service", 'Int'>
    readonly priceNote: FieldRef<"Service", 'String'>
    readonly duration: FieldRef<"Service", 'String'>
    readonly isPopular: FieldRef<"Service", 'Boolean'>
    readonly categoryId: FieldRef<"Service", 'String'>
    readonly createdAt: FieldRef<"Service", 'DateTime'>
    readonly updatedAt: FieldRef<"Service", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Service findUnique
   */
  export type ServiceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceInclude<ExtArgs> | null
    /**
     * Filter, which Service to fetch.
     */
    where: ServiceWhereUniqueInput
  }

  /**
   * Service findUniqueOrThrow
   */
  export type ServiceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceInclude<ExtArgs> | null
    /**
     * Filter, which Service to fetch.
     */
    where: ServiceWhereUniqueInput
  }

  /**
   * Service findFirst
   */
  export type ServiceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceInclude<ExtArgs> | null
    /**
     * Filter, which Service to fetch.
     */
    where?: ServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Services to fetch.
     */
    orderBy?: ServiceOrderByWithRelationInput | ServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Services.
     */
    cursor?: ServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Services from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Services.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Services.
     */
    distinct?: ServiceScalarFieldEnum | ServiceScalarFieldEnum[]
  }

  /**
   * Service findFirstOrThrow
   */
  export type ServiceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceInclude<ExtArgs> | null
    /**
     * Filter, which Service to fetch.
     */
    where?: ServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Services to fetch.
     */
    orderBy?: ServiceOrderByWithRelationInput | ServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Services.
     */
    cursor?: ServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Services from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Services.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Services.
     */
    distinct?: ServiceScalarFieldEnum | ServiceScalarFieldEnum[]
  }

  /**
   * Service findMany
   */
  export type ServiceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceInclude<ExtArgs> | null
    /**
     * Filter, which Services to fetch.
     */
    where?: ServiceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Services to fetch.
     */
    orderBy?: ServiceOrderByWithRelationInput | ServiceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Services.
     */
    cursor?: ServiceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Services from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Services.
     */
    skip?: number
    distinct?: ServiceScalarFieldEnum | ServiceScalarFieldEnum[]
  }

  /**
   * Service create
   */
  export type ServiceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceInclude<ExtArgs> | null
    /**
     * The data needed to create a Service.
     */
    data: XOR<ServiceCreateInput, ServiceUncheckedCreateInput>
  }

  /**
   * Service createMany
   */
  export type ServiceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Services.
     */
    data: ServiceCreateManyInput | ServiceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Service createManyAndReturn
   */
  export type ServiceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * The data used to create many Services.
     */
    data: ServiceCreateManyInput | ServiceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Service update
   */
  export type ServiceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceInclude<ExtArgs> | null
    /**
     * The data needed to update a Service.
     */
    data: XOR<ServiceUpdateInput, ServiceUncheckedUpdateInput>
    /**
     * Choose, which Service to update.
     */
    where: ServiceWhereUniqueInput
  }

  /**
   * Service updateMany
   */
  export type ServiceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Services.
     */
    data: XOR<ServiceUpdateManyMutationInput, ServiceUncheckedUpdateManyInput>
    /**
     * Filter which Services to update
     */
    where?: ServiceWhereInput
    /**
     * Limit how many Services to update.
     */
    limit?: number
  }

  /**
   * Service updateManyAndReturn
   */
  export type ServiceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * The data used to update Services.
     */
    data: XOR<ServiceUpdateManyMutationInput, ServiceUncheckedUpdateManyInput>
    /**
     * Filter which Services to update
     */
    where?: ServiceWhereInput
    /**
     * Limit how many Services to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Service upsert
   */
  export type ServiceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceInclude<ExtArgs> | null
    /**
     * The filter to search for the Service to update in case it exists.
     */
    where: ServiceWhereUniqueInput
    /**
     * In case the Service found by the `where` argument doesn't exist, create a new Service with this data.
     */
    create: XOR<ServiceCreateInput, ServiceUncheckedCreateInput>
    /**
     * In case the Service was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ServiceUpdateInput, ServiceUncheckedUpdateInput>
  }

  /**
   * Service delete
   */
  export type ServiceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceInclude<ExtArgs> | null
    /**
     * Filter which Service to delete.
     */
    where: ServiceWhereUniqueInput
  }

  /**
   * Service deleteMany
   */
  export type ServiceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Services to delete
     */
    where?: ServiceWhereInput
    /**
     * Limit how many Services to delete.
     */
    limit?: number
  }

  /**
   * Service without action
   */
  export type ServiceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Service
     */
    select?: ServiceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Service
     */
    omit?: ServiceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServiceInclude<ExtArgs> | null
  }


  /**
   * Model Lead
   */

  export type AggregateLead = {
    _count: LeadCountAggregateOutputType | null
    _min: LeadMinAggregateOutputType | null
    _max: LeadMaxAggregateOutputType | null
  }

  export type LeadMinAggregateOutputType = {
    id: string | null
    name: string | null
    contact: string | null
    serviceSlug: string | null
    message: string | null
    createdAt: Date | null
  }

  export type LeadMaxAggregateOutputType = {
    id: string | null
    name: string | null
    contact: string | null
    serviceSlug: string | null
    message: string | null
    createdAt: Date | null
  }

  export type LeadCountAggregateOutputType = {
    id: number
    name: number
    contact: number
    serviceSlug: number
    message: number
    createdAt: number
    _all: number
  }


  export type LeadMinAggregateInputType = {
    id?: true
    name?: true
    contact?: true
    serviceSlug?: true
    message?: true
    createdAt?: true
  }

  export type LeadMaxAggregateInputType = {
    id?: true
    name?: true
    contact?: true
    serviceSlug?: true
    message?: true
    createdAt?: true
  }

  export type LeadCountAggregateInputType = {
    id?: true
    name?: true
    contact?: true
    serviceSlug?: true
    message?: true
    createdAt?: true
    _all?: true
  }

  export type LeadAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Lead to aggregate.
     */
    where?: LeadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Leads to fetch.
     */
    orderBy?: LeadOrderByWithRelationInput | LeadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LeadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Leads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Leads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Leads
    **/
    _count?: true | LeadCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LeadMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LeadMaxAggregateInputType
  }

  export type GetLeadAggregateType<T extends LeadAggregateArgs> = {
        [P in keyof T & keyof AggregateLead]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLead[P]>
      : GetScalarType<T[P], AggregateLead[P]>
  }




  export type LeadGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LeadWhereInput
    orderBy?: LeadOrderByWithAggregationInput | LeadOrderByWithAggregationInput[]
    by: LeadScalarFieldEnum[] | LeadScalarFieldEnum
    having?: LeadScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LeadCountAggregateInputType | true
    _min?: LeadMinAggregateInputType
    _max?: LeadMaxAggregateInputType
  }

  export type LeadGroupByOutputType = {
    id: string
    name: string
    contact: string
    serviceSlug: string | null
    message: string | null
    createdAt: Date
    _count: LeadCountAggregateOutputType | null
    _min: LeadMinAggregateOutputType | null
    _max: LeadMaxAggregateOutputType | null
  }

  type GetLeadGroupByPayload<T extends LeadGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LeadGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LeadGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LeadGroupByOutputType[P]>
            : GetScalarType<T[P], LeadGroupByOutputType[P]>
        }
      >
    >


  export type LeadSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    contact?: boolean
    serviceSlug?: boolean
    message?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["lead"]>

  export type LeadSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    contact?: boolean
    serviceSlug?: boolean
    message?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["lead"]>

  export type LeadSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    contact?: boolean
    serviceSlug?: boolean
    message?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["lead"]>

  export type LeadSelectScalar = {
    id?: boolean
    name?: boolean
    contact?: boolean
    serviceSlug?: boolean
    message?: boolean
    createdAt?: boolean
  }

  export type LeadOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "contact" | "serviceSlug" | "message" | "createdAt", ExtArgs["result"]["lead"]>

  export type $LeadPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Lead"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      contact: string
      serviceSlug: string | null
      message: string | null
      createdAt: Date
    }, ExtArgs["result"]["lead"]>
    composites: {}
  }

  type LeadGetPayload<S extends boolean | null | undefined | LeadDefaultArgs> = $Result.GetResult<Prisma.$LeadPayload, S>

  type LeadCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LeadFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LeadCountAggregateInputType | true
    }

  export interface LeadDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Lead'], meta: { name: 'Lead' } }
    /**
     * Find zero or one Lead that matches the filter.
     * @param {LeadFindUniqueArgs} args - Arguments to find a Lead
     * @example
     * // Get one Lead
     * const lead = await prisma.lead.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LeadFindUniqueArgs>(args: SelectSubset<T, LeadFindUniqueArgs<ExtArgs>>): Prisma__LeadClient<$Result.GetResult<Prisma.$LeadPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Lead that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LeadFindUniqueOrThrowArgs} args - Arguments to find a Lead
     * @example
     * // Get one Lead
     * const lead = await prisma.lead.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LeadFindUniqueOrThrowArgs>(args: SelectSubset<T, LeadFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LeadClient<$Result.GetResult<Prisma.$LeadPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Lead that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadFindFirstArgs} args - Arguments to find a Lead
     * @example
     * // Get one Lead
     * const lead = await prisma.lead.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LeadFindFirstArgs>(args?: SelectSubset<T, LeadFindFirstArgs<ExtArgs>>): Prisma__LeadClient<$Result.GetResult<Prisma.$LeadPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Lead that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadFindFirstOrThrowArgs} args - Arguments to find a Lead
     * @example
     * // Get one Lead
     * const lead = await prisma.lead.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LeadFindFirstOrThrowArgs>(args?: SelectSubset<T, LeadFindFirstOrThrowArgs<ExtArgs>>): Prisma__LeadClient<$Result.GetResult<Prisma.$LeadPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Leads that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Leads
     * const leads = await prisma.lead.findMany()
     * 
     * // Get first 10 Leads
     * const leads = await prisma.lead.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const leadWithIdOnly = await prisma.lead.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LeadFindManyArgs>(args?: SelectSubset<T, LeadFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeadPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Lead.
     * @param {LeadCreateArgs} args - Arguments to create a Lead.
     * @example
     * // Create one Lead
     * const Lead = await prisma.lead.create({
     *   data: {
     *     // ... data to create a Lead
     *   }
     * })
     * 
     */
    create<T extends LeadCreateArgs>(args: SelectSubset<T, LeadCreateArgs<ExtArgs>>): Prisma__LeadClient<$Result.GetResult<Prisma.$LeadPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Leads.
     * @param {LeadCreateManyArgs} args - Arguments to create many Leads.
     * @example
     * // Create many Leads
     * const lead = await prisma.lead.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LeadCreateManyArgs>(args?: SelectSubset<T, LeadCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Leads and returns the data saved in the database.
     * @param {LeadCreateManyAndReturnArgs} args - Arguments to create many Leads.
     * @example
     * // Create many Leads
     * const lead = await prisma.lead.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Leads and only return the `id`
     * const leadWithIdOnly = await prisma.lead.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LeadCreateManyAndReturnArgs>(args?: SelectSubset<T, LeadCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeadPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Lead.
     * @param {LeadDeleteArgs} args - Arguments to delete one Lead.
     * @example
     * // Delete one Lead
     * const Lead = await prisma.lead.delete({
     *   where: {
     *     // ... filter to delete one Lead
     *   }
     * })
     * 
     */
    delete<T extends LeadDeleteArgs>(args: SelectSubset<T, LeadDeleteArgs<ExtArgs>>): Prisma__LeadClient<$Result.GetResult<Prisma.$LeadPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Lead.
     * @param {LeadUpdateArgs} args - Arguments to update one Lead.
     * @example
     * // Update one Lead
     * const lead = await prisma.lead.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LeadUpdateArgs>(args: SelectSubset<T, LeadUpdateArgs<ExtArgs>>): Prisma__LeadClient<$Result.GetResult<Prisma.$LeadPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Leads.
     * @param {LeadDeleteManyArgs} args - Arguments to filter Leads to delete.
     * @example
     * // Delete a few Leads
     * const { count } = await prisma.lead.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LeadDeleteManyArgs>(args?: SelectSubset<T, LeadDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Leads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Leads
     * const lead = await prisma.lead.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LeadUpdateManyArgs>(args: SelectSubset<T, LeadUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Leads and returns the data updated in the database.
     * @param {LeadUpdateManyAndReturnArgs} args - Arguments to update many Leads.
     * @example
     * // Update many Leads
     * const lead = await prisma.lead.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Leads and only return the `id`
     * const leadWithIdOnly = await prisma.lead.updateManyAndReturn({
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
    updateManyAndReturn<T extends LeadUpdateManyAndReturnArgs>(args: SelectSubset<T, LeadUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeadPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Lead.
     * @param {LeadUpsertArgs} args - Arguments to update or create a Lead.
     * @example
     * // Update or create a Lead
     * const lead = await prisma.lead.upsert({
     *   create: {
     *     // ... data to create a Lead
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Lead we want to update
     *   }
     * })
     */
    upsert<T extends LeadUpsertArgs>(args: SelectSubset<T, LeadUpsertArgs<ExtArgs>>): Prisma__LeadClient<$Result.GetResult<Prisma.$LeadPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Leads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadCountArgs} args - Arguments to filter Leads to count.
     * @example
     * // Count the number of Leads
     * const count = await prisma.lead.count({
     *   where: {
     *     // ... the filter for the Leads we want to count
     *   }
     * })
    **/
    count<T extends LeadCountArgs>(
      args?: Subset<T, LeadCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LeadCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Lead.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LeadAggregateArgs>(args: Subset<T, LeadAggregateArgs>): Prisma.PrismaPromise<GetLeadAggregateType<T>>

    /**
     * Group by Lead.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadGroupByArgs} args - Group by arguments.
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
      T extends LeadGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LeadGroupByArgs['orderBy'] }
        : { orderBy?: LeadGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, LeadGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeadGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Lead model
   */
  readonly fields: LeadFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Lead.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LeadClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Lead model
   */
  interface LeadFieldRefs {
    readonly id: FieldRef<"Lead", 'String'>
    readonly name: FieldRef<"Lead", 'String'>
    readonly contact: FieldRef<"Lead", 'String'>
    readonly serviceSlug: FieldRef<"Lead", 'String'>
    readonly message: FieldRef<"Lead", 'String'>
    readonly createdAt: FieldRef<"Lead", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Lead findUnique
   */
  export type LeadFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lead
     */
    select?: LeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Lead
     */
    omit?: LeadOmit<ExtArgs> | null
    /**
     * Filter, which Lead to fetch.
     */
    where: LeadWhereUniqueInput
  }

  /**
   * Lead findUniqueOrThrow
   */
  export type LeadFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lead
     */
    select?: LeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Lead
     */
    omit?: LeadOmit<ExtArgs> | null
    /**
     * Filter, which Lead to fetch.
     */
    where: LeadWhereUniqueInput
  }

  /**
   * Lead findFirst
   */
  export type LeadFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lead
     */
    select?: LeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Lead
     */
    omit?: LeadOmit<ExtArgs> | null
    /**
     * Filter, which Lead to fetch.
     */
    where?: LeadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Leads to fetch.
     */
    orderBy?: LeadOrderByWithRelationInput | LeadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Leads.
     */
    cursor?: LeadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Leads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Leads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Leads.
     */
    distinct?: LeadScalarFieldEnum | LeadScalarFieldEnum[]
  }

  /**
   * Lead findFirstOrThrow
   */
  export type LeadFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lead
     */
    select?: LeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Lead
     */
    omit?: LeadOmit<ExtArgs> | null
    /**
     * Filter, which Lead to fetch.
     */
    where?: LeadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Leads to fetch.
     */
    orderBy?: LeadOrderByWithRelationInput | LeadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Leads.
     */
    cursor?: LeadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Leads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Leads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Leads.
     */
    distinct?: LeadScalarFieldEnum | LeadScalarFieldEnum[]
  }

  /**
   * Lead findMany
   */
  export type LeadFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lead
     */
    select?: LeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Lead
     */
    omit?: LeadOmit<ExtArgs> | null
    /**
     * Filter, which Leads to fetch.
     */
    where?: LeadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Leads to fetch.
     */
    orderBy?: LeadOrderByWithRelationInput | LeadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Leads.
     */
    cursor?: LeadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Leads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Leads.
     */
    skip?: number
    distinct?: LeadScalarFieldEnum | LeadScalarFieldEnum[]
  }

  /**
   * Lead create
   */
  export type LeadCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lead
     */
    select?: LeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Lead
     */
    omit?: LeadOmit<ExtArgs> | null
    /**
     * The data needed to create a Lead.
     */
    data: XOR<LeadCreateInput, LeadUncheckedCreateInput>
  }

  /**
   * Lead createMany
   */
  export type LeadCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Leads.
     */
    data: LeadCreateManyInput | LeadCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Lead createManyAndReturn
   */
  export type LeadCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lead
     */
    select?: LeadSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Lead
     */
    omit?: LeadOmit<ExtArgs> | null
    /**
     * The data used to create many Leads.
     */
    data: LeadCreateManyInput | LeadCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Lead update
   */
  export type LeadUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lead
     */
    select?: LeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Lead
     */
    omit?: LeadOmit<ExtArgs> | null
    /**
     * The data needed to update a Lead.
     */
    data: XOR<LeadUpdateInput, LeadUncheckedUpdateInput>
    /**
     * Choose, which Lead to update.
     */
    where: LeadWhereUniqueInput
  }

  /**
   * Lead updateMany
   */
  export type LeadUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Leads.
     */
    data: XOR<LeadUpdateManyMutationInput, LeadUncheckedUpdateManyInput>
    /**
     * Filter which Leads to update
     */
    where?: LeadWhereInput
    /**
     * Limit how many Leads to update.
     */
    limit?: number
  }

  /**
   * Lead updateManyAndReturn
   */
  export type LeadUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lead
     */
    select?: LeadSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Lead
     */
    omit?: LeadOmit<ExtArgs> | null
    /**
     * The data used to update Leads.
     */
    data: XOR<LeadUpdateManyMutationInput, LeadUncheckedUpdateManyInput>
    /**
     * Filter which Leads to update
     */
    where?: LeadWhereInput
    /**
     * Limit how many Leads to update.
     */
    limit?: number
  }

  /**
   * Lead upsert
   */
  export type LeadUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lead
     */
    select?: LeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Lead
     */
    omit?: LeadOmit<ExtArgs> | null
    /**
     * The filter to search for the Lead to update in case it exists.
     */
    where: LeadWhereUniqueInput
    /**
     * In case the Lead found by the `where` argument doesn't exist, create a new Lead with this data.
     */
    create: XOR<LeadCreateInput, LeadUncheckedCreateInput>
    /**
     * In case the Lead was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LeadUpdateInput, LeadUncheckedUpdateInput>
  }

  /**
   * Lead delete
   */
  export type LeadDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lead
     */
    select?: LeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Lead
     */
    omit?: LeadOmit<ExtArgs> | null
    /**
     * Filter which Lead to delete.
     */
    where: LeadWhereUniqueInput
  }

  /**
   * Lead deleteMany
   */
  export type LeadDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Leads to delete
     */
    where?: LeadWhereInput
    /**
     * Limit how many Leads to delete.
     */
    limit?: number
  }

  /**
   * Lead without action
   */
  export type LeadDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lead
     */
    select?: LeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Lead
     */
    omit?: LeadOmit<ExtArgs> | null
  }


  /**
   * Model taxonomy_nodes
   */

  export type AggregateTaxonomy_nodes = {
    _count: Taxonomy_nodesCountAggregateOutputType | null
    _avg: Taxonomy_nodesAvgAggregateOutputType | null
    _sum: Taxonomy_nodesSumAggregateOutputType | null
    _min: Taxonomy_nodesMinAggregateOutputType | null
    _max: Taxonomy_nodesMaxAggregateOutputType | null
  }

  export type Taxonomy_nodesAvgAggregateOutputType = {
    level: number | null
    price_from_kopecks: number | null
    duration_days: number | null
    sort_order: number | null
  }

  export type Taxonomy_nodesSumAggregateOutputType = {
    level: number | null
    price_from_kopecks: number | null
    duration_days: number | null
    sort_order: number | null
  }

  export type Taxonomy_nodesMinAggregateOutputType = {
    uid: string | null
    primary_parent_uid: string | null
    tree_path: string | null
    level: number | null
    node_type: string | null
    version_added: string | null
    lifecycle_stage: string | null
    replaced_by_uid: string | null
    review_date: string | null
    slug: string | null
    title: string | null
    semantic_summary: string | null
    artifact: string | null
    kpi: string | null
    pricing_model: string | null
    tier: string | null
    price_from_kopecks: number | null
    duration_days: number | null
    is_featured: boolean | null
    created_at: Date | null
    updated_at: Date | null
    sort_order: number | null
    deleted_at: Date | null
    seo_title: string | null
    seo_description: string | null
    og_image: string | null
    no_index: boolean | null
  }

  export type Taxonomy_nodesMaxAggregateOutputType = {
    uid: string | null
    primary_parent_uid: string | null
    tree_path: string | null
    level: number | null
    node_type: string | null
    version_added: string | null
    lifecycle_stage: string | null
    replaced_by_uid: string | null
    review_date: string | null
    slug: string | null
    title: string | null
    semantic_summary: string | null
    artifact: string | null
    kpi: string | null
    pricing_model: string | null
    tier: string | null
    price_from_kopecks: number | null
    duration_days: number | null
    is_featured: boolean | null
    created_at: Date | null
    updated_at: Date | null
    sort_order: number | null
    deleted_at: Date | null
    seo_title: string | null
    seo_description: string | null
    og_image: string | null
    no_index: boolean | null
  }

  export type Taxonomy_nodesCountAggregateOutputType = {
    uid: number
    primary_parent_uid: number
    secondary_parent_uids: number
    tree_path: number
    level: number
    node_type: number
    version_added: number
    lifecycle_stage: number
    replaced_by_uid: number
    review_date: number
    slug: number
    title: number
    semantic_summary: number
    synonyms: number
    negative_keywords: number
    artifact: number
    kpi: number
    pricing_model: number
    tier: number
    allowed_facets: number
    prerequisite_uids: number
    upsell_uids: number
    includes_uids: number
    price_from_kopecks: number
    duration_days: number
    is_featured: number
    created_at: number
    updated_at: number
    sort_order: number
    deleted_at: number
    seo_title: number
    seo_description: number
    og_image: number
    no_index: number
    _all: number
  }


  export type Taxonomy_nodesAvgAggregateInputType = {
    level?: true
    price_from_kopecks?: true
    duration_days?: true
    sort_order?: true
  }

  export type Taxonomy_nodesSumAggregateInputType = {
    level?: true
    price_from_kopecks?: true
    duration_days?: true
    sort_order?: true
  }

  export type Taxonomy_nodesMinAggregateInputType = {
    uid?: true
    primary_parent_uid?: true
    tree_path?: true
    level?: true
    node_type?: true
    version_added?: true
    lifecycle_stage?: true
    replaced_by_uid?: true
    review_date?: true
    slug?: true
    title?: true
    semantic_summary?: true
    artifact?: true
    kpi?: true
    pricing_model?: true
    tier?: true
    price_from_kopecks?: true
    duration_days?: true
    is_featured?: true
    created_at?: true
    updated_at?: true
    sort_order?: true
    deleted_at?: true
    seo_title?: true
    seo_description?: true
    og_image?: true
    no_index?: true
  }

  export type Taxonomy_nodesMaxAggregateInputType = {
    uid?: true
    primary_parent_uid?: true
    tree_path?: true
    level?: true
    node_type?: true
    version_added?: true
    lifecycle_stage?: true
    replaced_by_uid?: true
    review_date?: true
    slug?: true
    title?: true
    semantic_summary?: true
    artifact?: true
    kpi?: true
    pricing_model?: true
    tier?: true
    price_from_kopecks?: true
    duration_days?: true
    is_featured?: true
    created_at?: true
    updated_at?: true
    sort_order?: true
    deleted_at?: true
    seo_title?: true
    seo_description?: true
    og_image?: true
    no_index?: true
  }

  export type Taxonomy_nodesCountAggregateInputType = {
    uid?: true
    primary_parent_uid?: true
    secondary_parent_uids?: true
    tree_path?: true
    level?: true
    node_type?: true
    version_added?: true
    lifecycle_stage?: true
    replaced_by_uid?: true
    review_date?: true
    slug?: true
    title?: true
    semantic_summary?: true
    synonyms?: true
    negative_keywords?: true
    artifact?: true
    kpi?: true
    pricing_model?: true
    tier?: true
    allowed_facets?: true
    prerequisite_uids?: true
    upsell_uids?: true
    includes_uids?: true
    price_from_kopecks?: true
    duration_days?: true
    is_featured?: true
    created_at?: true
    updated_at?: true
    sort_order?: true
    deleted_at?: true
    seo_title?: true
    seo_description?: true
    og_image?: true
    no_index?: true
    _all?: true
  }

  export type Taxonomy_nodesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which taxonomy_nodes to aggregate.
     */
    where?: taxonomy_nodesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of taxonomy_nodes to fetch.
     */
    orderBy?: taxonomy_nodesOrderByWithRelationInput | taxonomy_nodesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: taxonomy_nodesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` taxonomy_nodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` taxonomy_nodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned taxonomy_nodes
    **/
    _count?: true | Taxonomy_nodesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Taxonomy_nodesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Taxonomy_nodesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Taxonomy_nodesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Taxonomy_nodesMaxAggregateInputType
  }

  export type GetTaxonomy_nodesAggregateType<T extends Taxonomy_nodesAggregateArgs> = {
        [P in keyof T & keyof AggregateTaxonomy_nodes]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTaxonomy_nodes[P]>
      : GetScalarType<T[P], AggregateTaxonomy_nodes[P]>
  }




  export type taxonomy_nodesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: taxonomy_nodesWhereInput
    orderBy?: taxonomy_nodesOrderByWithAggregationInput | taxonomy_nodesOrderByWithAggregationInput[]
    by: Taxonomy_nodesScalarFieldEnum[] | Taxonomy_nodesScalarFieldEnum
    having?: taxonomy_nodesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Taxonomy_nodesCountAggregateInputType | true
    _avg?: Taxonomy_nodesAvgAggregateInputType
    _sum?: Taxonomy_nodesSumAggregateInputType
    _min?: Taxonomy_nodesMinAggregateInputType
    _max?: Taxonomy_nodesMaxAggregateInputType
  }

  export type Taxonomy_nodesGroupByOutputType = {
    uid: string
    primary_parent_uid: string | null
    secondary_parent_uids: JsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage: string
    replaced_by_uid: string | null
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms: JsonValue
    negative_keywords: JsonValue
    artifact: string | null
    kpi: string | null
    pricing_model: string | null
    tier: string | null
    allowed_facets: JsonValue
    prerequisite_uids: JsonValue
    upsell_uids: JsonValue
    includes_uids: JsonValue
    price_from_kopecks: number | null
    duration_days: number | null
    is_featured: boolean
    created_at: Date
    updated_at: Date
    sort_order: number
    deleted_at: Date | null
    seo_title: string | null
    seo_description: string | null
    og_image: string | null
    no_index: boolean
    _count: Taxonomy_nodesCountAggregateOutputType | null
    _avg: Taxonomy_nodesAvgAggregateOutputType | null
    _sum: Taxonomy_nodesSumAggregateOutputType | null
    _min: Taxonomy_nodesMinAggregateOutputType | null
    _max: Taxonomy_nodesMaxAggregateOutputType | null
  }

  type GetTaxonomy_nodesGroupByPayload<T extends taxonomy_nodesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Taxonomy_nodesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Taxonomy_nodesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Taxonomy_nodesGroupByOutputType[P]>
            : GetScalarType<T[P], Taxonomy_nodesGroupByOutputType[P]>
        }
      >
    >


  export type taxonomy_nodesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    uid?: boolean
    primary_parent_uid?: boolean
    secondary_parent_uids?: boolean
    tree_path?: boolean
    level?: boolean
    node_type?: boolean
    version_added?: boolean
    lifecycle_stage?: boolean
    replaced_by_uid?: boolean
    review_date?: boolean
    slug?: boolean
    title?: boolean
    semantic_summary?: boolean
    synonyms?: boolean
    negative_keywords?: boolean
    artifact?: boolean
    kpi?: boolean
    pricing_model?: boolean
    tier?: boolean
    allowed_facets?: boolean
    prerequisite_uids?: boolean
    upsell_uids?: boolean
    includes_uids?: boolean
    price_from_kopecks?: boolean
    duration_days?: boolean
    is_featured?: boolean
    created_at?: boolean
    updated_at?: boolean
    sort_order?: boolean
    deleted_at?: boolean
    seo_title?: boolean
    seo_description?: boolean
    og_image?: boolean
    no_index?: boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs>
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs>
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs>
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs>
    _count?: boolean | Taxonomy_nodesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["taxonomy_nodes"]>

  export type taxonomy_nodesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    uid?: boolean
    primary_parent_uid?: boolean
    secondary_parent_uids?: boolean
    tree_path?: boolean
    level?: boolean
    node_type?: boolean
    version_added?: boolean
    lifecycle_stage?: boolean
    replaced_by_uid?: boolean
    review_date?: boolean
    slug?: boolean
    title?: boolean
    semantic_summary?: boolean
    synonyms?: boolean
    negative_keywords?: boolean
    artifact?: boolean
    kpi?: boolean
    pricing_model?: boolean
    tier?: boolean
    allowed_facets?: boolean
    prerequisite_uids?: boolean
    upsell_uids?: boolean
    includes_uids?: boolean
    price_from_kopecks?: boolean
    duration_days?: boolean
    is_featured?: boolean
    created_at?: boolean
    updated_at?: boolean
    sort_order?: boolean
    deleted_at?: boolean
    seo_title?: boolean
    seo_description?: boolean
    og_image?: boolean
    no_index?: boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs>
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs>
  }, ExtArgs["result"]["taxonomy_nodes"]>

  export type taxonomy_nodesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    uid?: boolean
    primary_parent_uid?: boolean
    secondary_parent_uids?: boolean
    tree_path?: boolean
    level?: boolean
    node_type?: boolean
    version_added?: boolean
    lifecycle_stage?: boolean
    replaced_by_uid?: boolean
    review_date?: boolean
    slug?: boolean
    title?: boolean
    semantic_summary?: boolean
    synonyms?: boolean
    negative_keywords?: boolean
    artifact?: boolean
    kpi?: boolean
    pricing_model?: boolean
    tier?: boolean
    allowed_facets?: boolean
    prerequisite_uids?: boolean
    upsell_uids?: boolean
    includes_uids?: boolean
    price_from_kopecks?: boolean
    duration_days?: boolean
    is_featured?: boolean
    created_at?: boolean
    updated_at?: boolean
    sort_order?: boolean
    deleted_at?: boolean
    seo_title?: boolean
    seo_description?: boolean
    og_image?: boolean
    no_index?: boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs>
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs>
  }, ExtArgs["result"]["taxonomy_nodes"]>

  export type taxonomy_nodesSelectScalar = {
    uid?: boolean
    primary_parent_uid?: boolean
    secondary_parent_uids?: boolean
    tree_path?: boolean
    level?: boolean
    node_type?: boolean
    version_added?: boolean
    lifecycle_stage?: boolean
    replaced_by_uid?: boolean
    review_date?: boolean
    slug?: boolean
    title?: boolean
    semantic_summary?: boolean
    synonyms?: boolean
    negative_keywords?: boolean
    artifact?: boolean
    kpi?: boolean
    pricing_model?: boolean
    tier?: boolean
    allowed_facets?: boolean
    prerequisite_uids?: boolean
    upsell_uids?: boolean
    includes_uids?: boolean
    price_from_kopecks?: boolean
    duration_days?: boolean
    is_featured?: boolean
    created_at?: boolean
    updated_at?: boolean
    sort_order?: boolean
    deleted_at?: boolean
    seo_title?: boolean
    seo_description?: boolean
    og_image?: boolean
    no_index?: boolean
  }

  export type taxonomy_nodesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"uid" | "primary_parent_uid" | "secondary_parent_uids" | "tree_path" | "level" | "node_type" | "version_added" | "lifecycle_stage" | "replaced_by_uid" | "review_date" | "slug" | "title" | "semantic_summary" | "synonyms" | "negative_keywords" | "artifact" | "kpi" | "pricing_model" | "tier" | "allowed_facets" | "prerequisite_uids" | "upsell_uids" | "includes_uids" | "price_from_kopecks" | "duration_days" | "is_featured" | "created_at" | "updated_at" | "sort_order" | "deleted_at" | "seo_title" | "seo_description" | "og_image" | "no_index", ExtArgs["result"]["taxonomy_nodes"]>
  export type taxonomy_nodesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs>
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs>
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs>
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs>
    _count?: boolean | Taxonomy_nodesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type taxonomy_nodesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs>
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs>
  }
  export type taxonomy_nodesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs>
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: boolean | taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs>
  }

  export type $taxonomy_nodesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "taxonomy_nodes"
    objects: {
      taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes: Prisma.$taxonomy_nodesPayload<ExtArgs> | null
      other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes: Prisma.$taxonomy_nodesPayload<ExtArgs>[]
      taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes: Prisma.$taxonomy_nodesPayload<ExtArgs> | null
      other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes: Prisma.$taxonomy_nodesPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      uid: string
      primary_parent_uid: string | null
      secondary_parent_uids: Prisma.JsonValue
      tree_path: string
      level: number
      node_type: string
      version_added: string
      lifecycle_stage: string
      replaced_by_uid: string | null
      review_date: string
      slug: string
      title: string
      semantic_summary: string
      synonyms: Prisma.JsonValue
      negative_keywords: Prisma.JsonValue
      artifact: string | null
      kpi: string | null
      pricing_model: string | null
      tier: string | null
      allowed_facets: Prisma.JsonValue
      prerequisite_uids: Prisma.JsonValue
      upsell_uids: Prisma.JsonValue
      includes_uids: Prisma.JsonValue
      price_from_kopecks: number | null
      duration_days: number | null
      is_featured: boolean
      created_at: Date
      updated_at: Date
      sort_order: number
      deleted_at: Date | null
      seo_title: string | null
      seo_description: string | null
      og_image: string | null
      no_index: boolean
    }, ExtArgs["result"]["taxonomy_nodes"]>
    composites: {}
  }

  type taxonomy_nodesGetPayload<S extends boolean | null | undefined | taxonomy_nodesDefaultArgs> = $Result.GetResult<Prisma.$taxonomy_nodesPayload, S>

  type taxonomy_nodesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<taxonomy_nodesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Taxonomy_nodesCountAggregateInputType | true
    }

  export interface taxonomy_nodesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['taxonomy_nodes'], meta: { name: 'taxonomy_nodes' } }
    /**
     * Find zero or one Taxonomy_nodes that matches the filter.
     * @param {taxonomy_nodesFindUniqueArgs} args - Arguments to find a Taxonomy_nodes
     * @example
     * // Get one Taxonomy_nodes
     * const taxonomy_nodes = await prisma.taxonomy_nodes.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends taxonomy_nodesFindUniqueArgs>(args: SelectSubset<T, taxonomy_nodesFindUniqueArgs<ExtArgs>>): Prisma__taxonomy_nodesClient<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Taxonomy_nodes that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {taxonomy_nodesFindUniqueOrThrowArgs} args - Arguments to find a Taxonomy_nodes
     * @example
     * // Get one Taxonomy_nodes
     * const taxonomy_nodes = await prisma.taxonomy_nodes.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends taxonomy_nodesFindUniqueOrThrowArgs>(args: SelectSubset<T, taxonomy_nodesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__taxonomy_nodesClient<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Taxonomy_nodes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {taxonomy_nodesFindFirstArgs} args - Arguments to find a Taxonomy_nodes
     * @example
     * // Get one Taxonomy_nodes
     * const taxonomy_nodes = await prisma.taxonomy_nodes.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends taxonomy_nodesFindFirstArgs>(args?: SelectSubset<T, taxonomy_nodesFindFirstArgs<ExtArgs>>): Prisma__taxonomy_nodesClient<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Taxonomy_nodes that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {taxonomy_nodesFindFirstOrThrowArgs} args - Arguments to find a Taxonomy_nodes
     * @example
     * // Get one Taxonomy_nodes
     * const taxonomy_nodes = await prisma.taxonomy_nodes.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends taxonomy_nodesFindFirstOrThrowArgs>(args?: SelectSubset<T, taxonomy_nodesFindFirstOrThrowArgs<ExtArgs>>): Prisma__taxonomy_nodesClient<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Taxonomy_nodes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {taxonomy_nodesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Taxonomy_nodes
     * const taxonomy_nodes = await prisma.taxonomy_nodes.findMany()
     * 
     * // Get first 10 Taxonomy_nodes
     * const taxonomy_nodes = await prisma.taxonomy_nodes.findMany({ take: 10 })
     * 
     * // Only select the `uid`
     * const taxonomy_nodesWithUidOnly = await prisma.taxonomy_nodes.findMany({ select: { uid: true } })
     * 
     */
    findMany<T extends taxonomy_nodesFindManyArgs>(args?: SelectSubset<T, taxonomy_nodesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Taxonomy_nodes.
     * @param {taxonomy_nodesCreateArgs} args - Arguments to create a Taxonomy_nodes.
     * @example
     * // Create one Taxonomy_nodes
     * const Taxonomy_nodes = await prisma.taxonomy_nodes.create({
     *   data: {
     *     // ... data to create a Taxonomy_nodes
     *   }
     * })
     * 
     */
    create<T extends taxonomy_nodesCreateArgs>(args: SelectSubset<T, taxonomy_nodesCreateArgs<ExtArgs>>): Prisma__taxonomy_nodesClient<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Taxonomy_nodes.
     * @param {taxonomy_nodesCreateManyArgs} args - Arguments to create many Taxonomy_nodes.
     * @example
     * // Create many Taxonomy_nodes
     * const taxonomy_nodes = await prisma.taxonomy_nodes.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends taxonomy_nodesCreateManyArgs>(args?: SelectSubset<T, taxonomy_nodesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Taxonomy_nodes and returns the data saved in the database.
     * @param {taxonomy_nodesCreateManyAndReturnArgs} args - Arguments to create many Taxonomy_nodes.
     * @example
     * // Create many Taxonomy_nodes
     * const taxonomy_nodes = await prisma.taxonomy_nodes.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Taxonomy_nodes and only return the `uid`
     * const taxonomy_nodesWithUidOnly = await prisma.taxonomy_nodes.createManyAndReturn({
     *   select: { uid: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends taxonomy_nodesCreateManyAndReturnArgs>(args?: SelectSubset<T, taxonomy_nodesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Taxonomy_nodes.
     * @param {taxonomy_nodesDeleteArgs} args - Arguments to delete one Taxonomy_nodes.
     * @example
     * // Delete one Taxonomy_nodes
     * const Taxonomy_nodes = await prisma.taxonomy_nodes.delete({
     *   where: {
     *     // ... filter to delete one Taxonomy_nodes
     *   }
     * })
     * 
     */
    delete<T extends taxonomy_nodesDeleteArgs>(args: SelectSubset<T, taxonomy_nodesDeleteArgs<ExtArgs>>): Prisma__taxonomy_nodesClient<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Taxonomy_nodes.
     * @param {taxonomy_nodesUpdateArgs} args - Arguments to update one Taxonomy_nodes.
     * @example
     * // Update one Taxonomy_nodes
     * const taxonomy_nodes = await prisma.taxonomy_nodes.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends taxonomy_nodesUpdateArgs>(args: SelectSubset<T, taxonomy_nodesUpdateArgs<ExtArgs>>): Prisma__taxonomy_nodesClient<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Taxonomy_nodes.
     * @param {taxonomy_nodesDeleteManyArgs} args - Arguments to filter Taxonomy_nodes to delete.
     * @example
     * // Delete a few Taxonomy_nodes
     * const { count } = await prisma.taxonomy_nodes.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends taxonomy_nodesDeleteManyArgs>(args?: SelectSubset<T, taxonomy_nodesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Taxonomy_nodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {taxonomy_nodesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Taxonomy_nodes
     * const taxonomy_nodes = await prisma.taxonomy_nodes.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends taxonomy_nodesUpdateManyArgs>(args: SelectSubset<T, taxonomy_nodesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Taxonomy_nodes and returns the data updated in the database.
     * @param {taxonomy_nodesUpdateManyAndReturnArgs} args - Arguments to update many Taxonomy_nodes.
     * @example
     * // Update many Taxonomy_nodes
     * const taxonomy_nodes = await prisma.taxonomy_nodes.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Taxonomy_nodes and only return the `uid`
     * const taxonomy_nodesWithUidOnly = await prisma.taxonomy_nodes.updateManyAndReturn({
     *   select: { uid: true },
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
    updateManyAndReturn<T extends taxonomy_nodesUpdateManyAndReturnArgs>(args: SelectSubset<T, taxonomy_nodesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Taxonomy_nodes.
     * @param {taxonomy_nodesUpsertArgs} args - Arguments to update or create a Taxonomy_nodes.
     * @example
     * // Update or create a Taxonomy_nodes
     * const taxonomy_nodes = await prisma.taxonomy_nodes.upsert({
     *   create: {
     *     // ... data to create a Taxonomy_nodes
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Taxonomy_nodes we want to update
     *   }
     * })
     */
    upsert<T extends taxonomy_nodesUpsertArgs>(args: SelectSubset<T, taxonomy_nodesUpsertArgs<ExtArgs>>): Prisma__taxonomy_nodesClient<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Taxonomy_nodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {taxonomy_nodesCountArgs} args - Arguments to filter Taxonomy_nodes to count.
     * @example
     * // Count the number of Taxonomy_nodes
     * const count = await prisma.taxonomy_nodes.count({
     *   where: {
     *     // ... the filter for the Taxonomy_nodes we want to count
     *   }
     * })
    **/
    count<T extends taxonomy_nodesCountArgs>(
      args?: Subset<T, taxonomy_nodesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Taxonomy_nodesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Taxonomy_nodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Taxonomy_nodesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Taxonomy_nodesAggregateArgs>(args: Subset<T, Taxonomy_nodesAggregateArgs>): Prisma.PrismaPromise<GetTaxonomy_nodesAggregateType<T>>

    /**
     * Group by Taxonomy_nodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {taxonomy_nodesGroupByArgs} args - Group by arguments.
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
      T extends taxonomy_nodesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: taxonomy_nodesGroupByArgs['orderBy'] }
        : { orderBy?: taxonomy_nodesGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, taxonomy_nodesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTaxonomy_nodesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the taxonomy_nodes model
   */
  readonly fields: taxonomy_nodesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for taxonomy_nodes.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__taxonomy_nodesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes<T extends taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs> = {}>(args?: Subset<T, taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs>>): Prisma__taxonomy_nodesClient<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes<T extends taxonomy_nodes$other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs> = {}>(args?: Subset<T, taxonomy_nodes$other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes<T extends taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs> = {}>(args?: Subset<T, taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs>>): Prisma__taxonomy_nodesClient<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes<T extends taxonomy_nodes$other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs> = {}>(args?: Subset<T, taxonomy_nodes$other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$taxonomy_nodesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the taxonomy_nodes model
   */
  interface taxonomy_nodesFieldRefs {
    readonly uid: FieldRef<"taxonomy_nodes", 'String'>
    readonly primary_parent_uid: FieldRef<"taxonomy_nodes", 'String'>
    readonly secondary_parent_uids: FieldRef<"taxonomy_nodes", 'Json'>
    readonly tree_path: FieldRef<"taxonomy_nodes", 'String'>
    readonly level: FieldRef<"taxonomy_nodes", 'Int'>
    readonly node_type: FieldRef<"taxonomy_nodes", 'String'>
    readonly version_added: FieldRef<"taxonomy_nodes", 'String'>
    readonly lifecycle_stage: FieldRef<"taxonomy_nodes", 'String'>
    readonly replaced_by_uid: FieldRef<"taxonomy_nodes", 'String'>
    readonly review_date: FieldRef<"taxonomy_nodes", 'String'>
    readonly slug: FieldRef<"taxonomy_nodes", 'String'>
    readonly title: FieldRef<"taxonomy_nodes", 'String'>
    readonly semantic_summary: FieldRef<"taxonomy_nodes", 'String'>
    readonly synonyms: FieldRef<"taxonomy_nodes", 'Json'>
    readonly negative_keywords: FieldRef<"taxonomy_nodes", 'Json'>
    readonly artifact: FieldRef<"taxonomy_nodes", 'String'>
    readonly kpi: FieldRef<"taxonomy_nodes", 'String'>
    readonly pricing_model: FieldRef<"taxonomy_nodes", 'String'>
    readonly tier: FieldRef<"taxonomy_nodes", 'String'>
    readonly allowed_facets: FieldRef<"taxonomy_nodes", 'Json'>
    readonly prerequisite_uids: FieldRef<"taxonomy_nodes", 'Json'>
    readonly upsell_uids: FieldRef<"taxonomy_nodes", 'Json'>
    readonly includes_uids: FieldRef<"taxonomy_nodes", 'Json'>
    readonly price_from_kopecks: FieldRef<"taxonomy_nodes", 'Int'>
    readonly duration_days: FieldRef<"taxonomy_nodes", 'Int'>
    readonly is_featured: FieldRef<"taxonomy_nodes", 'Boolean'>
    readonly created_at: FieldRef<"taxonomy_nodes", 'DateTime'>
    readonly updated_at: FieldRef<"taxonomy_nodes", 'DateTime'>
    readonly sort_order: FieldRef<"taxonomy_nodes", 'Int'>
    readonly deleted_at: FieldRef<"taxonomy_nodes", 'DateTime'>
    readonly seo_title: FieldRef<"taxonomy_nodes", 'String'>
    readonly seo_description: FieldRef<"taxonomy_nodes", 'String'>
    readonly og_image: FieldRef<"taxonomy_nodes", 'String'>
    readonly no_index: FieldRef<"taxonomy_nodes", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * taxonomy_nodes findUnique
   */
  export type taxonomy_nodesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    /**
     * Filter, which taxonomy_nodes to fetch.
     */
    where: taxonomy_nodesWhereUniqueInput
  }

  /**
   * taxonomy_nodes findUniqueOrThrow
   */
  export type taxonomy_nodesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    /**
     * Filter, which taxonomy_nodes to fetch.
     */
    where: taxonomy_nodesWhereUniqueInput
  }

  /**
   * taxonomy_nodes findFirst
   */
  export type taxonomy_nodesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    /**
     * Filter, which taxonomy_nodes to fetch.
     */
    where?: taxonomy_nodesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of taxonomy_nodes to fetch.
     */
    orderBy?: taxonomy_nodesOrderByWithRelationInput | taxonomy_nodesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for taxonomy_nodes.
     */
    cursor?: taxonomy_nodesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` taxonomy_nodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` taxonomy_nodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of taxonomy_nodes.
     */
    distinct?: Taxonomy_nodesScalarFieldEnum | Taxonomy_nodesScalarFieldEnum[]
  }

  /**
   * taxonomy_nodes findFirstOrThrow
   */
  export type taxonomy_nodesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    /**
     * Filter, which taxonomy_nodes to fetch.
     */
    where?: taxonomy_nodesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of taxonomy_nodes to fetch.
     */
    orderBy?: taxonomy_nodesOrderByWithRelationInput | taxonomy_nodesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for taxonomy_nodes.
     */
    cursor?: taxonomy_nodesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` taxonomy_nodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` taxonomy_nodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of taxonomy_nodes.
     */
    distinct?: Taxonomy_nodesScalarFieldEnum | Taxonomy_nodesScalarFieldEnum[]
  }

  /**
   * taxonomy_nodes findMany
   */
  export type taxonomy_nodesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    /**
     * Filter, which taxonomy_nodes to fetch.
     */
    where?: taxonomy_nodesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of taxonomy_nodes to fetch.
     */
    orderBy?: taxonomy_nodesOrderByWithRelationInput | taxonomy_nodesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing taxonomy_nodes.
     */
    cursor?: taxonomy_nodesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` taxonomy_nodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` taxonomy_nodes.
     */
    skip?: number
    distinct?: Taxonomy_nodesScalarFieldEnum | Taxonomy_nodesScalarFieldEnum[]
  }

  /**
   * taxonomy_nodes create
   */
  export type taxonomy_nodesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    /**
     * The data needed to create a taxonomy_nodes.
     */
    data: XOR<taxonomy_nodesCreateInput, taxonomy_nodesUncheckedCreateInput>
  }

  /**
   * taxonomy_nodes createMany
   */
  export type taxonomy_nodesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many taxonomy_nodes.
     */
    data: taxonomy_nodesCreateManyInput | taxonomy_nodesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * taxonomy_nodes createManyAndReturn
   */
  export type taxonomy_nodesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * The data used to create many taxonomy_nodes.
     */
    data: taxonomy_nodesCreateManyInput | taxonomy_nodesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * taxonomy_nodes update
   */
  export type taxonomy_nodesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    /**
     * The data needed to update a taxonomy_nodes.
     */
    data: XOR<taxonomy_nodesUpdateInput, taxonomy_nodesUncheckedUpdateInput>
    /**
     * Choose, which taxonomy_nodes to update.
     */
    where: taxonomy_nodesWhereUniqueInput
  }

  /**
   * taxonomy_nodes updateMany
   */
  export type taxonomy_nodesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update taxonomy_nodes.
     */
    data: XOR<taxonomy_nodesUpdateManyMutationInput, taxonomy_nodesUncheckedUpdateManyInput>
    /**
     * Filter which taxonomy_nodes to update
     */
    where?: taxonomy_nodesWhereInput
    /**
     * Limit how many taxonomy_nodes to update.
     */
    limit?: number
  }

  /**
   * taxonomy_nodes updateManyAndReturn
   */
  export type taxonomy_nodesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * The data used to update taxonomy_nodes.
     */
    data: XOR<taxonomy_nodesUpdateManyMutationInput, taxonomy_nodesUncheckedUpdateManyInput>
    /**
     * Filter which taxonomy_nodes to update
     */
    where?: taxonomy_nodesWhereInput
    /**
     * Limit how many taxonomy_nodes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * taxonomy_nodes upsert
   */
  export type taxonomy_nodesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    /**
     * The filter to search for the taxonomy_nodes to update in case it exists.
     */
    where: taxonomy_nodesWhereUniqueInput
    /**
     * In case the taxonomy_nodes found by the `where` argument doesn't exist, create a new taxonomy_nodes with this data.
     */
    create: XOR<taxonomy_nodesCreateInput, taxonomy_nodesUncheckedCreateInput>
    /**
     * In case the taxonomy_nodes was found with the provided `where` argument, update it with this data.
     */
    update: XOR<taxonomy_nodesUpdateInput, taxonomy_nodesUncheckedUpdateInput>
  }

  /**
   * taxonomy_nodes delete
   */
  export type taxonomy_nodesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    /**
     * Filter which taxonomy_nodes to delete.
     */
    where: taxonomy_nodesWhereUniqueInput
  }

  /**
   * taxonomy_nodes deleteMany
   */
  export type taxonomy_nodesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which taxonomy_nodes to delete
     */
    where?: taxonomy_nodesWhereInput
    /**
     * Limit how many taxonomy_nodes to delete.
     */
    limit?: number
  }

  /**
   * taxonomy_nodes.taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes
   */
  export type taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    where?: taxonomy_nodesWhereInput
  }

  /**
   * taxonomy_nodes.other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes
   */
  export type taxonomy_nodes$other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    where?: taxonomy_nodesWhereInput
    orderBy?: taxonomy_nodesOrderByWithRelationInput | taxonomy_nodesOrderByWithRelationInput[]
    cursor?: taxonomy_nodesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Taxonomy_nodesScalarFieldEnum | Taxonomy_nodesScalarFieldEnum[]
  }

  /**
   * taxonomy_nodes.taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes
   */
  export type taxonomy_nodes$taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    where?: taxonomy_nodesWhereInput
  }

  /**
   * taxonomy_nodes.other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes
   */
  export type taxonomy_nodes$other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
    where?: taxonomy_nodesWhereInput
    orderBy?: taxonomy_nodesOrderByWithRelationInput | taxonomy_nodesOrderByWithRelationInput[]
    cursor?: taxonomy_nodesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Taxonomy_nodesScalarFieldEnum | Taxonomy_nodesScalarFieldEnum[]
  }

  /**
   * taxonomy_nodes without action
   */
  export type taxonomy_nodesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the taxonomy_nodes
     */
    select?: taxonomy_nodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the taxonomy_nodes
     */
    omit?: taxonomy_nodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: taxonomy_nodesInclude<ExtArgs> | null
  }


  /**
   * Model ConsentLog
   */

  export type AggregateConsentLog = {
    _count: ConsentLogCountAggregateOutputType | null
    _min: ConsentLogMinAggregateOutputType | null
    _max: ConsentLogMaxAggregateOutputType | null
  }

  export type ConsentLogMinAggregateOutputType = {
    id: string | null
    subject: string | null
    purpose: string | null
    documentVersion: string | null
    createdAt: Date | null
  }

  export type ConsentLogMaxAggregateOutputType = {
    id: string | null
    subject: string | null
    purpose: string | null
    documentVersion: string | null
    createdAt: Date | null
  }

  export type ConsentLogCountAggregateOutputType = {
    id: number
    subject: number
    purpose: number
    documentVersion: number
    createdAt: number
    _all: number
  }


  export type ConsentLogMinAggregateInputType = {
    id?: true
    subject?: true
    purpose?: true
    documentVersion?: true
    createdAt?: true
  }

  export type ConsentLogMaxAggregateInputType = {
    id?: true
    subject?: true
    purpose?: true
    documentVersion?: true
    createdAt?: true
  }

  export type ConsentLogCountAggregateInputType = {
    id?: true
    subject?: true
    purpose?: true
    documentVersion?: true
    createdAt?: true
    _all?: true
  }

  export type ConsentLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConsentLog to aggregate.
     */
    where?: ConsentLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConsentLogs to fetch.
     */
    orderBy?: ConsentLogOrderByWithRelationInput | ConsentLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ConsentLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConsentLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConsentLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ConsentLogs
    **/
    _count?: true | ConsentLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ConsentLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ConsentLogMaxAggregateInputType
  }

  export type GetConsentLogAggregateType<T extends ConsentLogAggregateArgs> = {
        [P in keyof T & keyof AggregateConsentLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateConsentLog[P]>
      : GetScalarType<T[P], AggregateConsentLog[P]>
  }




  export type ConsentLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConsentLogWhereInput
    orderBy?: ConsentLogOrderByWithAggregationInput | ConsentLogOrderByWithAggregationInput[]
    by: ConsentLogScalarFieldEnum[] | ConsentLogScalarFieldEnum
    having?: ConsentLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ConsentLogCountAggregateInputType | true
    _min?: ConsentLogMinAggregateInputType
    _max?: ConsentLogMaxAggregateInputType
  }

  export type ConsentLogGroupByOutputType = {
    id: string
    subject: string
    purpose: string
    documentVersion: string
    createdAt: Date
    _count: ConsentLogCountAggregateOutputType | null
    _min: ConsentLogMinAggregateOutputType | null
    _max: ConsentLogMaxAggregateOutputType | null
  }

  type GetConsentLogGroupByPayload<T extends ConsentLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ConsentLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ConsentLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ConsentLogGroupByOutputType[P]>
            : GetScalarType<T[P], ConsentLogGroupByOutputType[P]>
        }
      >
    >


  export type ConsentLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subject?: boolean
    purpose?: boolean
    documentVersion?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["consentLog"]>

  export type ConsentLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subject?: boolean
    purpose?: boolean
    documentVersion?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["consentLog"]>

  export type ConsentLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subject?: boolean
    purpose?: boolean
    documentVersion?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["consentLog"]>

  export type ConsentLogSelectScalar = {
    id?: boolean
    subject?: boolean
    purpose?: boolean
    documentVersion?: boolean
    createdAt?: boolean
  }

  export type ConsentLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "subject" | "purpose" | "documentVersion" | "createdAt", ExtArgs["result"]["consentLog"]>

  export type $ConsentLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ConsentLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      subject: string
      purpose: string
      documentVersion: string
      createdAt: Date
    }, ExtArgs["result"]["consentLog"]>
    composites: {}
  }

  type ConsentLogGetPayload<S extends boolean | null | undefined | ConsentLogDefaultArgs> = $Result.GetResult<Prisma.$ConsentLogPayload, S>

  type ConsentLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ConsentLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ConsentLogCountAggregateInputType | true
    }

  export interface ConsentLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ConsentLog'], meta: { name: 'ConsentLog' } }
    /**
     * Find zero or one ConsentLog that matches the filter.
     * @param {ConsentLogFindUniqueArgs} args - Arguments to find a ConsentLog
     * @example
     * // Get one ConsentLog
     * const consentLog = await prisma.consentLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ConsentLogFindUniqueArgs>(args: SelectSubset<T, ConsentLogFindUniqueArgs<ExtArgs>>): Prisma__ConsentLogClient<$Result.GetResult<Prisma.$ConsentLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ConsentLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ConsentLogFindUniqueOrThrowArgs} args - Arguments to find a ConsentLog
     * @example
     * // Get one ConsentLog
     * const consentLog = await prisma.consentLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ConsentLogFindUniqueOrThrowArgs>(args: SelectSubset<T, ConsentLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ConsentLogClient<$Result.GetResult<Prisma.$ConsentLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ConsentLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentLogFindFirstArgs} args - Arguments to find a ConsentLog
     * @example
     * // Get one ConsentLog
     * const consentLog = await prisma.consentLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ConsentLogFindFirstArgs>(args?: SelectSubset<T, ConsentLogFindFirstArgs<ExtArgs>>): Prisma__ConsentLogClient<$Result.GetResult<Prisma.$ConsentLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ConsentLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentLogFindFirstOrThrowArgs} args - Arguments to find a ConsentLog
     * @example
     * // Get one ConsentLog
     * const consentLog = await prisma.consentLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ConsentLogFindFirstOrThrowArgs>(args?: SelectSubset<T, ConsentLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__ConsentLogClient<$Result.GetResult<Prisma.$ConsentLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ConsentLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ConsentLogs
     * const consentLogs = await prisma.consentLog.findMany()
     * 
     * // Get first 10 ConsentLogs
     * const consentLogs = await prisma.consentLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const consentLogWithIdOnly = await prisma.consentLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ConsentLogFindManyArgs>(args?: SelectSubset<T, ConsentLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConsentLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ConsentLog.
     * @param {ConsentLogCreateArgs} args - Arguments to create a ConsentLog.
     * @example
     * // Create one ConsentLog
     * const ConsentLog = await prisma.consentLog.create({
     *   data: {
     *     // ... data to create a ConsentLog
     *   }
     * })
     * 
     */
    create<T extends ConsentLogCreateArgs>(args: SelectSubset<T, ConsentLogCreateArgs<ExtArgs>>): Prisma__ConsentLogClient<$Result.GetResult<Prisma.$ConsentLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ConsentLogs.
     * @param {ConsentLogCreateManyArgs} args - Arguments to create many ConsentLogs.
     * @example
     * // Create many ConsentLogs
     * const consentLog = await prisma.consentLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ConsentLogCreateManyArgs>(args?: SelectSubset<T, ConsentLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ConsentLogs and returns the data saved in the database.
     * @param {ConsentLogCreateManyAndReturnArgs} args - Arguments to create many ConsentLogs.
     * @example
     * // Create many ConsentLogs
     * const consentLog = await prisma.consentLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ConsentLogs and only return the `id`
     * const consentLogWithIdOnly = await prisma.consentLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ConsentLogCreateManyAndReturnArgs>(args?: SelectSubset<T, ConsentLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConsentLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ConsentLog.
     * @param {ConsentLogDeleteArgs} args - Arguments to delete one ConsentLog.
     * @example
     * // Delete one ConsentLog
     * const ConsentLog = await prisma.consentLog.delete({
     *   where: {
     *     // ... filter to delete one ConsentLog
     *   }
     * })
     * 
     */
    delete<T extends ConsentLogDeleteArgs>(args: SelectSubset<T, ConsentLogDeleteArgs<ExtArgs>>): Prisma__ConsentLogClient<$Result.GetResult<Prisma.$ConsentLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ConsentLog.
     * @param {ConsentLogUpdateArgs} args - Arguments to update one ConsentLog.
     * @example
     * // Update one ConsentLog
     * const consentLog = await prisma.consentLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ConsentLogUpdateArgs>(args: SelectSubset<T, ConsentLogUpdateArgs<ExtArgs>>): Prisma__ConsentLogClient<$Result.GetResult<Prisma.$ConsentLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ConsentLogs.
     * @param {ConsentLogDeleteManyArgs} args - Arguments to filter ConsentLogs to delete.
     * @example
     * // Delete a few ConsentLogs
     * const { count } = await prisma.consentLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ConsentLogDeleteManyArgs>(args?: SelectSubset<T, ConsentLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConsentLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ConsentLogs
     * const consentLog = await prisma.consentLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ConsentLogUpdateManyArgs>(args: SelectSubset<T, ConsentLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConsentLogs and returns the data updated in the database.
     * @param {ConsentLogUpdateManyAndReturnArgs} args - Arguments to update many ConsentLogs.
     * @example
     * // Update many ConsentLogs
     * const consentLog = await prisma.consentLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ConsentLogs and only return the `id`
     * const consentLogWithIdOnly = await prisma.consentLog.updateManyAndReturn({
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
    updateManyAndReturn<T extends ConsentLogUpdateManyAndReturnArgs>(args: SelectSubset<T, ConsentLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConsentLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ConsentLog.
     * @param {ConsentLogUpsertArgs} args - Arguments to update or create a ConsentLog.
     * @example
     * // Update or create a ConsentLog
     * const consentLog = await prisma.consentLog.upsert({
     *   create: {
     *     // ... data to create a ConsentLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ConsentLog we want to update
     *   }
     * })
     */
    upsert<T extends ConsentLogUpsertArgs>(args: SelectSubset<T, ConsentLogUpsertArgs<ExtArgs>>): Prisma__ConsentLogClient<$Result.GetResult<Prisma.$ConsentLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ConsentLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentLogCountArgs} args - Arguments to filter ConsentLogs to count.
     * @example
     * // Count the number of ConsentLogs
     * const count = await prisma.consentLog.count({
     *   where: {
     *     // ... the filter for the ConsentLogs we want to count
     *   }
     * })
    **/
    count<T extends ConsentLogCountArgs>(
      args?: Subset<T, ConsentLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ConsentLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ConsentLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ConsentLogAggregateArgs>(args: Subset<T, ConsentLogAggregateArgs>): Prisma.PrismaPromise<GetConsentLogAggregateType<T>>

    /**
     * Group by ConsentLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConsentLogGroupByArgs} args - Group by arguments.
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
      T extends ConsentLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ConsentLogGroupByArgs['orderBy'] }
        : { orderBy?: ConsentLogGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ConsentLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConsentLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ConsentLog model
   */
  readonly fields: ConsentLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ConsentLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ConsentLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the ConsentLog model
   */
  interface ConsentLogFieldRefs {
    readonly id: FieldRef<"ConsentLog", 'String'>
    readonly subject: FieldRef<"ConsentLog", 'String'>
    readonly purpose: FieldRef<"ConsentLog", 'String'>
    readonly documentVersion: FieldRef<"ConsentLog", 'String'>
    readonly createdAt: FieldRef<"ConsentLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ConsentLog findUnique
   */
  export type ConsentLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentLog
     */
    select?: ConsentLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentLog
     */
    omit?: ConsentLogOmit<ExtArgs> | null
    /**
     * Filter, which ConsentLog to fetch.
     */
    where: ConsentLogWhereUniqueInput
  }

  /**
   * ConsentLog findUniqueOrThrow
   */
  export type ConsentLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentLog
     */
    select?: ConsentLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentLog
     */
    omit?: ConsentLogOmit<ExtArgs> | null
    /**
     * Filter, which ConsentLog to fetch.
     */
    where: ConsentLogWhereUniqueInput
  }

  /**
   * ConsentLog findFirst
   */
  export type ConsentLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentLog
     */
    select?: ConsentLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentLog
     */
    omit?: ConsentLogOmit<ExtArgs> | null
    /**
     * Filter, which ConsentLog to fetch.
     */
    where?: ConsentLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConsentLogs to fetch.
     */
    orderBy?: ConsentLogOrderByWithRelationInput | ConsentLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ConsentLogs.
     */
    cursor?: ConsentLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConsentLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConsentLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConsentLogs.
     */
    distinct?: ConsentLogScalarFieldEnum | ConsentLogScalarFieldEnum[]
  }

  /**
   * ConsentLog findFirstOrThrow
   */
  export type ConsentLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentLog
     */
    select?: ConsentLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentLog
     */
    omit?: ConsentLogOmit<ExtArgs> | null
    /**
     * Filter, which ConsentLog to fetch.
     */
    where?: ConsentLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConsentLogs to fetch.
     */
    orderBy?: ConsentLogOrderByWithRelationInput | ConsentLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ConsentLogs.
     */
    cursor?: ConsentLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConsentLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConsentLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConsentLogs.
     */
    distinct?: ConsentLogScalarFieldEnum | ConsentLogScalarFieldEnum[]
  }

  /**
   * ConsentLog findMany
   */
  export type ConsentLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentLog
     */
    select?: ConsentLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentLog
     */
    omit?: ConsentLogOmit<ExtArgs> | null
    /**
     * Filter, which ConsentLogs to fetch.
     */
    where?: ConsentLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConsentLogs to fetch.
     */
    orderBy?: ConsentLogOrderByWithRelationInput | ConsentLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ConsentLogs.
     */
    cursor?: ConsentLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConsentLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConsentLogs.
     */
    skip?: number
    distinct?: ConsentLogScalarFieldEnum | ConsentLogScalarFieldEnum[]
  }

  /**
   * ConsentLog create
   */
  export type ConsentLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentLog
     */
    select?: ConsentLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentLog
     */
    omit?: ConsentLogOmit<ExtArgs> | null
    /**
     * The data needed to create a ConsentLog.
     */
    data: XOR<ConsentLogCreateInput, ConsentLogUncheckedCreateInput>
  }

  /**
   * ConsentLog createMany
   */
  export type ConsentLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ConsentLogs.
     */
    data: ConsentLogCreateManyInput | ConsentLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ConsentLog createManyAndReturn
   */
  export type ConsentLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentLog
     */
    select?: ConsentLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentLog
     */
    omit?: ConsentLogOmit<ExtArgs> | null
    /**
     * The data used to create many ConsentLogs.
     */
    data: ConsentLogCreateManyInput | ConsentLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ConsentLog update
   */
  export type ConsentLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentLog
     */
    select?: ConsentLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentLog
     */
    omit?: ConsentLogOmit<ExtArgs> | null
    /**
     * The data needed to update a ConsentLog.
     */
    data: XOR<ConsentLogUpdateInput, ConsentLogUncheckedUpdateInput>
    /**
     * Choose, which ConsentLog to update.
     */
    where: ConsentLogWhereUniqueInput
  }

  /**
   * ConsentLog updateMany
   */
  export type ConsentLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ConsentLogs.
     */
    data: XOR<ConsentLogUpdateManyMutationInput, ConsentLogUncheckedUpdateManyInput>
    /**
     * Filter which ConsentLogs to update
     */
    where?: ConsentLogWhereInput
    /**
     * Limit how many ConsentLogs to update.
     */
    limit?: number
  }

  /**
   * ConsentLog updateManyAndReturn
   */
  export type ConsentLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentLog
     */
    select?: ConsentLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentLog
     */
    omit?: ConsentLogOmit<ExtArgs> | null
    /**
     * The data used to update ConsentLogs.
     */
    data: XOR<ConsentLogUpdateManyMutationInput, ConsentLogUncheckedUpdateManyInput>
    /**
     * Filter which ConsentLogs to update
     */
    where?: ConsentLogWhereInput
    /**
     * Limit how many ConsentLogs to update.
     */
    limit?: number
  }

  /**
   * ConsentLog upsert
   */
  export type ConsentLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentLog
     */
    select?: ConsentLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentLog
     */
    omit?: ConsentLogOmit<ExtArgs> | null
    /**
     * The filter to search for the ConsentLog to update in case it exists.
     */
    where: ConsentLogWhereUniqueInput
    /**
     * In case the ConsentLog found by the `where` argument doesn't exist, create a new ConsentLog with this data.
     */
    create: XOR<ConsentLogCreateInput, ConsentLogUncheckedCreateInput>
    /**
     * In case the ConsentLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ConsentLogUpdateInput, ConsentLogUncheckedUpdateInput>
  }

  /**
   * ConsentLog delete
   */
  export type ConsentLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentLog
     */
    select?: ConsentLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentLog
     */
    omit?: ConsentLogOmit<ExtArgs> | null
    /**
     * Filter which ConsentLog to delete.
     */
    where: ConsentLogWhereUniqueInput
  }

  /**
   * ConsentLog deleteMany
   */
  export type ConsentLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConsentLogs to delete
     */
    where?: ConsentLogWhereInput
    /**
     * Limit how many ConsentLogs to delete.
     */
    limit?: number
  }

  /**
   * ConsentLog without action
   */
  export type ConsentLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConsentLog
     */
    select?: ConsentLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConsentLog
     */
    omit?: ConsentLogOmit<ExtArgs> | null
  }


  /**
   * Model LeadOutbox
   */

  export type AggregateLeadOutbox = {
    _count: LeadOutboxCountAggregateOutputType | null
    _avg: LeadOutboxAvgAggregateOutputType | null
    _sum: LeadOutboxSumAggregateOutputType | null
    _min: LeadOutboxMinAggregateOutputType | null
    _max: LeadOutboxMaxAggregateOutputType | null
  }

  export type LeadOutboxAvgAggregateOutputType = {
    attempts: number | null
  }

  export type LeadOutboxSumAggregateOutputType = {
    attempts: number | null
  }

  export type LeadOutboxMinAggregateOutputType = {
    id: string | null
    leadId: string | null
    status: string | null
    attempts: number | null
    availableAt: Date | null
    processedAt: Date | null
    lastError: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LeadOutboxMaxAggregateOutputType = {
    id: string | null
    leadId: string | null
    status: string | null
    attempts: number | null
    availableAt: Date | null
    processedAt: Date | null
    lastError: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LeadOutboxCountAggregateOutputType = {
    id: number
    leadId: number
    status: number
    attempts: number
    availableAt: number
    processedAt: number
    lastError: number
    payloadJson: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type LeadOutboxAvgAggregateInputType = {
    attempts?: true
  }

  export type LeadOutboxSumAggregateInputType = {
    attempts?: true
  }

  export type LeadOutboxMinAggregateInputType = {
    id?: true
    leadId?: true
    status?: true
    attempts?: true
    availableAt?: true
    processedAt?: true
    lastError?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LeadOutboxMaxAggregateInputType = {
    id?: true
    leadId?: true
    status?: true
    attempts?: true
    availableAt?: true
    processedAt?: true
    lastError?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LeadOutboxCountAggregateInputType = {
    id?: true
    leadId?: true
    status?: true
    attempts?: true
    availableAt?: true
    processedAt?: true
    lastError?: true
    payloadJson?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type LeadOutboxAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LeadOutbox to aggregate.
     */
    where?: LeadOutboxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeadOutboxes to fetch.
     */
    orderBy?: LeadOutboxOrderByWithRelationInput | LeadOutboxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LeadOutboxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeadOutboxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeadOutboxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LeadOutboxes
    **/
    _count?: true | LeadOutboxCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LeadOutboxAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LeadOutboxSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LeadOutboxMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LeadOutboxMaxAggregateInputType
  }

  export type GetLeadOutboxAggregateType<T extends LeadOutboxAggregateArgs> = {
        [P in keyof T & keyof AggregateLeadOutbox]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLeadOutbox[P]>
      : GetScalarType<T[P], AggregateLeadOutbox[P]>
  }




  export type LeadOutboxGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LeadOutboxWhereInput
    orderBy?: LeadOutboxOrderByWithAggregationInput | LeadOutboxOrderByWithAggregationInput[]
    by: LeadOutboxScalarFieldEnum[] | LeadOutboxScalarFieldEnum
    having?: LeadOutboxScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LeadOutboxCountAggregateInputType | true
    _avg?: LeadOutboxAvgAggregateInputType
    _sum?: LeadOutboxSumAggregateInputType
    _min?: LeadOutboxMinAggregateInputType
    _max?: LeadOutboxMaxAggregateInputType
  }

  export type LeadOutboxGroupByOutputType = {
    id: string
    leadId: string
    status: string
    attempts: number
    availableAt: Date
    processedAt: Date | null
    lastError: string | null
    payloadJson: JsonValue
    createdAt: Date
    updatedAt: Date
    _count: LeadOutboxCountAggregateOutputType | null
    _avg: LeadOutboxAvgAggregateOutputType | null
    _sum: LeadOutboxSumAggregateOutputType | null
    _min: LeadOutboxMinAggregateOutputType | null
    _max: LeadOutboxMaxAggregateOutputType | null
  }

  type GetLeadOutboxGroupByPayload<T extends LeadOutboxGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LeadOutboxGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LeadOutboxGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LeadOutboxGroupByOutputType[P]>
            : GetScalarType<T[P], LeadOutboxGroupByOutputType[P]>
        }
      >
    >


  export type LeadOutboxSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    leadId?: boolean
    status?: boolean
    attempts?: boolean
    availableAt?: boolean
    processedAt?: boolean
    lastError?: boolean
    payloadJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["leadOutbox"]>

  export type LeadOutboxSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    leadId?: boolean
    status?: boolean
    attempts?: boolean
    availableAt?: boolean
    processedAt?: boolean
    lastError?: boolean
    payloadJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["leadOutbox"]>

  export type LeadOutboxSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    leadId?: boolean
    status?: boolean
    attempts?: boolean
    availableAt?: boolean
    processedAt?: boolean
    lastError?: boolean
    payloadJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["leadOutbox"]>

  export type LeadOutboxSelectScalar = {
    id?: boolean
    leadId?: boolean
    status?: boolean
    attempts?: boolean
    availableAt?: boolean
    processedAt?: boolean
    lastError?: boolean
    payloadJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type LeadOutboxOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "leadId" | "status" | "attempts" | "availableAt" | "processedAt" | "lastError" | "payloadJson" | "createdAt" | "updatedAt", ExtArgs["result"]["leadOutbox"]>

  export type $LeadOutboxPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LeadOutbox"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      leadId: string
      status: string
      attempts: number
      availableAt: Date
      processedAt: Date | null
      lastError: string | null
      payloadJson: Prisma.JsonValue
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["leadOutbox"]>
    composites: {}
  }

  type LeadOutboxGetPayload<S extends boolean | null | undefined | LeadOutboxDefaultArgs> = $Result.GetResult<Prisma.$LeadOutboxPayload, S>

  type LeadOutboxCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LeadOutboxFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LeadOutboxCountAggregateInputType | true
    }

  export interface LeadOutboxDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LeadOutbox'], meta: { name: 'LeadOutbox' } }
    /**
     * Find zero or one LeadOutbox that matches the filter.
     * @param {LeadOutboxFindUniqueArgs} args - Arguments to find a LeadOutbox
     * @example
     * // Get one LeadOutbox
     * const leadOutbox = await prisma.leadOutbox.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LeadOutboxFindUniqueArgs>(args: SelectSubset<T, LeadOutboxFindUniqueArgs<ExtArgs>>): Prisma__LeadOutboxClient<$Result.GetResult<Prisma.$LeadOutboxPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LeadOutbox that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LeadOutboxFindUniqueOrThrowArgs} args - Arguments to find a LeadOutbox
     * @example
     * // Get one LeadOutbox
     * const leadOutbox = await prisma.leadOutbox.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LeadOutboxFindUniqueOrThrowArgs>(args: SelectSubset<T, LeadOutboxFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LeadOutboxClient<$Result.GetResult<Prisma.$LeadOutboxPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LeadOutbox that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadOutboxFindFirstArgs} args - Arguments to find a LeadOutbox
     * @example
     * // Get one LeadOutbox
     * const leadOutbox = await prisma.leadOutbox.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LeadOutboxFindFirstArgs>(args?: SelectSubset<T, LeadOutboxFindFirstArgs<ExtArgs>>): Prisma__LeadOutboxClient<$Result.GetResult<Prisma.$LeadOutboxPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LeadOutbox that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadOutboxFindFirstOrThrowArgs} args - Arguments to find a LeadOutbox
     * @example
     * // Get one LeadOutbox
     * const leadOutbox = await prisma.leadOutbox.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LeadOutboxFindFirstOrThrowArgs>(args?: SelectSubset<T, LeadOutboxFindFirstOrThrowArgs<ExtArgs>>): Prisma__LeadOutboxClient<$Result.GetResult<Prisma.$LeadOutboxPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LeadOutboxes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadOutboxFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LeadOutboxes
     * const leadOutboxes = await prisma.leadOutbox.findMany()
     * 
     * // Get first 10 LeadOutboxes
     * const leadOutboxes = await prisma.leadOutbox.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const leadOutboxWithIdOnly = await prisma.leadOutbox.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LeadOutboxFindManyArgs>(args?: SelectSubset<T, LeadOutboxFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeadOutboxPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LeadOutbox.
     * @param {LeadOutboxCreateArgs} args - Arguments to create a LeadOutbox.
     * @example
     * // Create one LeadOutbox
     * const LeadOutbox = await prisma.leadOutbox.create({
     *   data: {
     *     // ... data to create a LeadOutbox
     *   }
     * })
     * 
     */
    create<T extends LeadOutboxCreateArgs>(args: SelectSubset<T, LeadOutboxCreateArgs<ExtArgs>>): Prisma__LeadOutboxClient<$Result.GetResult<Prisma.$LeadOutboxPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LeadOutboxes.
     * @param {LeadOutboxCreateManyArgs} args - Arguments to create many LeadOutboxes.
     * @example
     * // Create many LeadOutboxes
     * const leadOutbox = await prisma.leadOutbox.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LeadOutboxCreateManyArgs>(args?: SelectSubset<T, LeadOutboxCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LeadOutboxes and returns the data saved in the database.
     * @param {LeadOutboxCreateManyAndReturnArgs} args - Arguments to create many LeadOutboxes.
     * @example
     * // Create many LeadOutboxes
     * const leadOutbox = await prisma.leadOutbox.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LeadOutboxes and only return the `id`
     * const leadOutboxWithIdOnly = await prisma.leadOutbox.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LeadOutboxCreateManyAndReturnArgs>(args?: SelectSubset<T, LeadOutboxCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeadOutboxPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LeadOutbox.
     * @param {LeadOutboxDeleteArgs} args - Arguments to delete one LeadOutbox.
     * @example
     * // Delete one LeadOutbox
     * const LeadOutbox = await prisma.leadOutbox.delete({
     *   where: {
     *     // ... filter to delete one LeadOutbox
     *   }
     * })
     * 
     */
    delete<T extends LeadOutboxDeleteArgs>(args: SelectSubset<T, LeadOutboxDeleteArgs<ExtArgs>>): Prisma__LeadOutboxClient<$Result.GetResult<Prisma.$LeadOutboxPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LeadOutbox.
     * @param {LeadOutboxUpdateArgs} args - Arguments to update one LeadOutbox.
     * @example
     * // Update one LeadOutbox
     * const leadOutbox = await prisma.leadOutbox.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LeadOutboxUpdateArgs>(args: SelectSubset<T, LeadOutboxUpdateArgs<ExtArgs>>): Prisma__LeadOutboxClient<$Result.GetResult<Prisma.$LeadOutboxPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LeadOutboxes.
     * @param {LeadOutboxDeleteManyArgs} args - Arguments to filter LeadOutboxes to delete.
     * @example
     * // Delete a few LeadOutboxes
     * const { count } = await prisma.leadOutbox.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LeadOutboxDeleteManyArgs>(args?: SelectSubset<T, LeadOutboxDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LeadOutboxes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadOutboxUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LeadOutboxes
     * const leadOutbox = await prisma.leadOutbox.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LeadOutboxUpdateManyArgs>(args: SelectSubset<T, LeadOutboxUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LeadOutboxes and returns the data updated in the database.
     * @param {LeadOutboxUpdateManyAndReturnArgs} args - Arguments to update many LeadOutboxes.
     * @example
     * // Update many LeadOutboxes
     * const leadOutbox = await prisma.leadOutbox.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LeadOutboxes and only return the `id`
     * const leadOutboxWithIdOnly = await prisma.leadOutbox.updateManyAndReturn({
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
    updateManyAndReturn<T extends LeadOutboxUpdateManyAndReturnArgs>(args: SelectSubset<T, LeadOutboxUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LeadOutboxPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LeadOutbox.
     * @param {LeadOutboxUpsertArgs} args - Arguments to update or create a LeadOutbox.
     * @example
     * // Update or create a LeadOutbox
     * const leadOutbox = await prisma.leadOutbox.upsert({
     *   create: {
     *     // ... data to create a LeadOutbox
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LeadOutbox we want to update
     *   }
     * })
     */
    upsert<T extends LeadOutboxUpsertArgs>(args: SelectSubset<T, LeadOutboxUpsertArgs<ExtArgs>>): Prisma__LeadOutboxClient<$Result.GetResult<Prisma.$LeadOutboxPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LeadOutboxes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadOutboxCountArgs} args - Arguments to filter LeadOutboxes to count.
     * @example
     * // Count the number of LeadOutboxes
     * const count = await prisma.leadOutbox.count({
     *   where: {
     *     // ... the filter for the LeadOutboxes we want to count
     *   }
     * })
    **/
    count<T extends LeadOutboxCountArgs>(
      args?: Subset<T, LeadOutboxCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LeadOutboxCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LeadOutbox.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadOutboxAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LeadOutboxAggregateArgs>(args: Subset<T, LeadOutboxAggregateArgs>): Prisma.PrismaPromise<GetLeadOutboxAggregateType<T>>

    /**
     * Group by LeadOutbox.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LeadOutboxGroupByArgs} args - Group by arguments.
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
      T extends LeadOutboxGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LeadOutboxGroupByArgs['orderBy'] }
        : { orderBy?: LeadOutboxGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, LeadOutboxGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeadOutboxGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LeadOutbox model
   */
  readonly fields: LeadOutboxFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LeadOutbox.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LeadOutboxClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the LeadOutbox model
   */
  interface LeadOutboxFieldRefs {
    readonly id: FieldRef<"LeadOutbox", 'String'>
    readonly leadId: FieldRef<"LeadOutbox", 'String'>
    readonly status: FieldRef<"LeadOutbox", 'String'>
    readonly attempts: FieldRef<"LeadOutbox", 'Int'>
    readonly availableAt: FieldRef<"LeadOutbox", 'DateTime'>
    readonly processedAt: FieldRef<"LeadOutbox", 'DateTime'>
    readonly lastError: FieldRef<"LeadOutbox", 'String'>
    readonly payloadJson: FieldRef<"LeadOutbox", 'Json'>
    readonly createdAt: FieldRef<"LeadOutbox", 'DateTime'>
    readonly updatedAt: FieldRef<"LeadOutbox", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LeadOutbox findUnique
   */
  export type LeadOutboxFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeadOutbox
     */
    select?: LeadOutboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LeadOutbox
     */
    omit?: LeadOutboxOmit<ExtArgs> | null
    /**
     * Filter, which LeadOutbox to fetch.
     */
    where: LeadOutboxWhereUniqueInput
  }

  /**
   * LeadOutbox findUniqueOrThrow
   */
  export type LeadOutboxFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeadOutbox
     */
    select?: LeadOutboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LeadOutbox
     */
    omit?: LeadOutboxOmit<ExtArgs> | null
    /**
     * Filter, which LeadOutbox to fetch.
     */
    where: LeadOutboxWhereUniqueInput
  }

  /**
   * LeadOutbox findFirst
   */
  export type LeadOutboxFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeadOutbox
     */
    select?: LeadOutboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LeadOutbox
     */
    omit?: LeadOutboxOmit<ExtArgs> | null
    /**
     * Filter, which LeadOutbox to fetch.
     */
    where?: LeadOutboxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeadOutboxes to fetch.
     */
    orderBy?: LeadOutboxOrderByWithRelationInput | LeadOutboxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LeadOutboxes.
     */
    cursor?: LeadOutboxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeadOutboxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeadOutboxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LeadOutboxes.
     */
    distinct?: LeadOutboxScalarFieldEnum | LeadOutboxScalarFieldEnum[]
  }

  /**
   * LeadOutbox findFirstOrThrow
   */
  export type LeadOutboxFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeadOutbox
     */
    select?: LeadOutboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LeadOutbox
     */
    omit?: LeadOutboxOmit<ExtArgs> | null
    /**
     * Filter, which LeadOutbox to fetch.
     */
    where?: LeadOutboxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeadOutboxes to fetch.
     */
    orderBy?: LeadOutboxOrderByWithRelationInput | LeadOutboxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LeadOutboxes.
     */
    cursor?: LeadOutboxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeadOutboxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeadOutboxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LeadOutboxes.
     */
    distinct?: LeadOutboxScalarFieldEnum | LeadOutboxScalarFieldEnum[]
  }

  /**
   * LeadOutbox findMany
   */
  export type LeadOutboxFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeadOutbox
     */
    select?: LeadOutboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LeadOutbox
     */
    omit?: LeadOutboxOmit<ExtArgs> | null
    /**
     * Filter, which LeadOutboxes to fetch.
     */
    where?: LeadOutboxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LeadOutboxes to fetch.
     */
    orderBy?: LeadOutboxOrderByWithRelationInput | LeadOutboxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LeadOutboxes.
     */
    cursor?: LeadOutboxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LeadOutboxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LeadOutboxes.
     */
    skip?: number
    distinct?: LeadOutboxScalarFieldEnum | LeadOutboxScalarFieldEnum[]
  }

  /**
   * LeadOutbox create
   */
  export type LeadOutboxCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeadOutbox
     */
    select?: LeadOutboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LeadOutbox
     */
    omit?: LeadOutboxOmit<ExtArgs> | null
    /**
     * The data needed to create a LeadOutbox.
     */
    data: XOR<LeadOutboxCreateInput, LeadOutboxUncheckedCreateInput>
  }

  /**
   * LeadOutbox createMany
   */
  export type LeadOutboxCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LeadOutboxes.
     */
    data: LeadOutboxCreateManyInput | LeadOutboxCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LeadOutbox createManyAndReturn
   */
  export type LeadOutboxCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeadOutbox
     */
    select?: LeadOutboxSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LeadOutbox
     */
    omit?: LeadOutboxOmit<ExtArgs> | null
    /**
     * The data used to create many LeadOutboxes.
     */
    data: LeadOutboxCreateManyInput | LeadOutboxCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LeadOutbox update
   */
  export type LeadOutboxUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeadOutbox
     */
    select?: LeadOutboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LeadOutbox
     */
    omit?: LeadOutboxOmit<ExtArgs> | null
    /**
     * The data needed to update a LeadOutbox.
     */
    data: XOR<LeadOutboxUpdateInput, LeadOutboxUncheckedUpdateInput>
    /**
     * Choose, which LeadOutbox to update.
     */
    where: LeadOutboxWhereUniqueInput
  }

  /**
   * LeadOutbox updateMany
   */
  export type LeadOutboxUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LeadOutboxes.
     */
    data: XOR<LeadOutboxUpdateManyMutationInput, LeadOutboxUncheckedUpdateManyInput>
    /**
     * Filter which LeadOutboxes to update
     */
    where?: LeadOutboxWhereInput
    /**
     * Limit how many LeadOutboxes to update.
     */
    limit?: number
  }

  /**
   * LeadOutbox updateManyAndReturn
   */
  export type LeadOutboxUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeadOutbox
     */
    select?: LeadOutboxSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LeadOutbox
     */
    omit?: LeadOutboxOmit<ExtArgs> | null
    /**
     * The data used to update LeadOutboxes.
     */
    data: XOR<LeadOutboxUpdateManyMutationInput, LeadOutboxUncheckedUpdateManyInput>
    /**
     * Filter which LeadOutboxes to update
     */
    where?: LeadOutboxWhereInput
    /**
     * Limit how many LeadOutboxes to update.
     */
    limit?: number
  }

  /**
   * LeadOutbox upsert
   */
  export type LeadOutboxUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeadOutbox
     */
    select?: LeadOutboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LeadOutbox
     */
    omit?: LeadOutboxOmit<ExtArgs> | null
    /**
     * The filter to search for the LeadOutbox to update in case it exists.
     */
    where: LeadOutboxWhereUniqueInput
    /**
     * In case the LeadOutbox found by the `where` argument doesn't exist, create a new LeadOutbox with this data.
     */
    create: XOR<LeadOutboxCreateInput, LeadOutboxUncheckedCreateInput>
    /**
     * In case the LeadOutbox was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LeadOutboxUpdateInput, LeadOutboxUncheckedUpdateInput>
  }

  /**
   * LeadOutbox delete
   */
  export type LeadOutboxDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeadOutbox
     */
    select?: LeadOutboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LeadOutbox
     */
    omit?: LeadOutboxOmit<ExtArgs> | null
    /**
     * Filter which LeadOutbox to delete.
     */
    where: LeadOutboxWhereUniqueInput
  }

  /**
   * LeadOutbox deleteMany
   */
  export type LeadOutboxDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LeadOutboxes to delete
     */
    where?: LeadOutboxWhereInput
    /**
     * Limit how many LeadOutboxes to delete.
     */
    limit?: number
  }

  /**
   * LeadOutbox without action
   */
  export type LeadOutboxDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LeadOutbox
     */
    select?: LeadOutboxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LeadOutbox
     */
    omit?: LeadOutboxOmit<ExtArgs> | null
  }


  /**
   * Model SatelliteProject
   */

  export type AggregateSatelliteProject = {
    _count: SatelliteProjectCountAggregateOutputType | null
    _avg: SatelliteProjectAvgAggregateOutputType | null
    _sum: SatelliteProjectSumAggregateOutputType | null
    _min: SatelliteProjectMinAggregateOutputType | null
    _max: SatelliteProjectMaxAggregateOutputType | null
  }

  export type SatelliteProjectAvgAggregateOutputType = {
    dbLatencyMs: number | null
  }

  export type SatelliteProjectSumAggregateOutputType = {
    dbLatencyMs: number | null
  }

  export type SatelliteProjectMinAggregateOutputType = {
    id: string | null
    slug: string | null
    name: string | null
    domain: string | null
    apiKeyHash: string | null
    webhookSecret: string | null
    isActive: boolean | null
    preset: string | null
    healthStatus: $Enums.HealthStatus | null
    lastHeartbeatAt: Date | null
    dbLatencyMs: number | null
    currentReleaseSha: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SatelliteProjectMaxAggregateOutputType = {
    id: string | null
    slug: string | null
    name: string | null
    domain: string | null
    apiKeyHash: string | null
    webhookSecret: string | null
    isActive: boolean | null
    preset: string | null
    healthStatus: $Enums.HealthStatus | null
    lastHeartbeatAt: Date | null
    dbLatencyMs: number | null
    currentReleaseSha: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SatelliteProjectCountAggregateOutputType = {
    id: number
    slug: number
    name: number
    domain: number
    apiKeyHash: number
    webhookSecret: number
    isActive: number
    preset: number
    healthStatus: number
    lastHeartbeatAt: number
    dbLatencyMs: number
    currentReleaseSha: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SatelliteProjectAvgAggregateInputType = {
    dbLatencyMs?: true
  }

  export type SatelliteProjectSumAggregateInputType = {
    dbLatencyMs?: true
  }

  export type SatelliteProjectMinAggregateInputType = {
    id?: true
    slug?: true
    name?: true
    domain?: true
    apiKeyHash?: true
    webhookSecret?: true
    isActive?: true
    preset?: true
    healthStatus?: true
    lastHeartbeatAt?: true
    dbLatencyMs?: true
    currentReleaseSha?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SatelliteProjectMaxAggregateInputType = {
    id?: true
    slug?: true
    name?: true
    domain?: true
    apiKeyHash?: true
    webhookSecret?: true
    isActive?: true
    preset?: true
    healthStatus?: true
    lastHeartbeatAt?: true
    dbLatencyMs?: true
    currentReleaseSha?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SatelliteProjectCountAggregateInputType = {
    id?: true
    slug?: true
    name?: true
    domain?: true
    apiKeyHash?: true
    webhookSecret?: true
    isActive?: true
    preset?: true
    healthStatus?: true
    lastHeartbeatAt?: true
    dbLatencyMs?: true
    currentReleaseSha?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SatelliteProjectAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SatelliteProject to aggregate.
     */
    where?: SatelliteProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SatelliteProjects to fetch.
     */
    orderBy?: SatelliteProjectOrderByWithRelationInput | SatelliteProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SatelliteProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SatelliteProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SatelliteProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SatelliteProjects
    **/
    _count?: true | SatelliteProjectCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SatelliteProjectAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SatelliteProjectSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SatelliteProjectMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SatelliteProjectMaxAggregateInputType
  }

  export type GetSatelliteProjectAggregateType<T extends SatelliteProjectAggregateArgs> = {
        [P in keyof T & keyof AggregateSatelliteProject]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSatelliteProject[P]>
      : GetScalarType<T[P], AggregateSatelliteProject[P]>
  }




  export type SatelliteProjectGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SatelliteProjectWhereInput
    orderBy?: SatelliteProjectOrderByWithAggregationInput | SatelliteProjectOrderByWithAggregationInput[]
    by: SatelliteProjectScalarFieldEnum[] | SatelliteProjectScalarFieldEnum
    having?: SatelliteProjectScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SatelliteProjectCountAggregateInputType | true
    _avg?: SatelliteProjectAvgAggregateInputType
    _sum?: SatelliteProjectSumAggregateInputType
    _min?: SatelliteProjectMinAggregateInputType
    _max?: SatelliteProjectMaxAggregateInputType
  }

  export type SatelliteProjectGroupByOutputType = {
    id: string
    slug: string
    name: string
    domain: string | null
    apiKeyHash: string
    webhookSecret: string
    isActive: boolean
    preset: string
    healthStatus: $Enums.HealthStatus
    lastHeartbeatAt: Date | null
    dbLatencyMs: number | null
    currentReleaseSha: string | null
    createdAt: Date
    updatedAt: Date
    _count: SatelliteProjectCountAggregateOutputType | null
    _avg: SatelliteProjectAvgAggregateOutputType | null
    _sum: SatelliteProjectSumAggregateOutputType | null
    _min: SatelliteProjectMinAggregateOutputType | null
    _max: SatelliteProjectMaxAggregateOutputType | null
  }

  type GetSatelliteProjectGroupByPayload<T extends SatelliteProjectGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SatelliteProjectGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SatelliteProjectGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SatelliteProjectGroupByOutputType[P]>
            : GetScalarType<T[P], SatelliteProjectGroupByOutputType[P]>
        }
      >
    >


  export type SatelliteProjectSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    name?: boolean
    domain?: boolean
    apiKeyHash?: boolean
    webhookSecret?: boolean
    isActive?: boolean
    preset?: boolean
    healthStatus?: boolean
    lastHeartbeatAt?: boolean
    dbLatencyMs?: boolean
    currentReleaseSha?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    events?: boolean | SatelliteProject$eventsArgs<ExtArgs>
    _count?: boolean | SatelliteProjectCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["satelliteProject"]>

  export type SatelliteProjectSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    name?: boolean
    domain?: boolean
    apiKeyHash?: boolean
    webhookSecret?: boolean
    isActive?: boolean
    preset?: boolean
    healthStatus?: boolean
    lastHeartbeatAt?: boolean
    dbLatencyMs?: boolean
    currentReleaseSha?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["satelliteProject"]>

  export type SatelliteProjectSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    name?: boolean
    domain?: boolean
    apiKeyHash?: boolean
    webhookSecret?: boolean
    isActive?: boolean
    preset?: boolean
    healthStatus?: boolean
    lastHeartbeatAt?: boolean
    dbLatencyMs?: boolean
    currentReleaseSha?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["satelliteProject"]>

  export type SatelliteProjectSelectScalar = {
    id?: boolean
    slug?: boolean
    name?: boolean
    domain?: boolean
    apiKeyHash?: boolean
    webhookSecret?: boolean
    isActive?: boolean
    preset?: boolean
    healthStatus?: boolean
    lastHeartbeatAt?: boolean
    dbLatencyMs?: boolean
    currentReleaseSha?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SatelliteProjectOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "slug" | "name" | "domain" | "apiKeyHash" | "webhookSecret" | "isActive" | "preset" | "healthStatus" | "lastHeartbeatAt" | "dbLatencyMs" | "currentReleaseSha" | "createdAt" | "updatedAt", ExtArgs["result"]["satelliteProject"]>
  export type SatelliteProjectInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    events?: boolean | SatelliteProject$eventsArgs<ExtArgs>
    _count?: boolean | SatelliteProjectCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SatelliteProjectIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type SatelliteProjectIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $SatelliteProjectPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SatelliteProject"
    objects: {
      events: Prisma.$SatelliteEventLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      slug: string
      name: string
      domain: string | null
      apiKeyHash: string
      webhookSecret: string
      isActive: boolean
      preset: string
      healthStatus: $Enums.HealthStatus
      lastHeartbeatAt: Date | null
      dbLatencyMs: number | null
      currentReleaseSha: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["satelliteProject"]>
    composites: {}
  }

  type SatelliteProjectGetPayload<S extends boolean | null | undefined | SatelliteProjectDefaultArgs> = $Result.GetResult<Prisma.$SatelliteProjectPayload, S>

  type SatelliteProjectCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SatelliteProjectFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SatelliteProjectCountAggregateInputType | true
    }

  export interface SatelliteProjectDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SatelliteProject'], meta: { name: 'SatelliteProject' } }
    /**
     * Find zero or one SatelliteProject that matches the filter.
     * @param {SatelliteProjectFindUniqueArgs} args - Arguments to find a SatelliteProject
     * @example
     * // Get one SatelliteProject
     * const satelliteProject = await prisma.satelliteProject.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SatelliteProjectFindUniqueArgs>(args: SelectSubset<T, SatelliteProjectFindUniqueArgs<ExtArgs>>): Prisma__SatelliteProjectClient<$Result.GetResult<Prisma.$SatelliteProjectPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SatelliteProject that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SatelliteProjectFindUniqueOrThrowArgs} args - Arguments to find a SatelliteProject
     * @example
     * // Get one SatelliteProject
     * const satelliteProject = await prisma.satelliteProject.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SatelliteProjectFindUniqueOrThrowArgs>(args: SelectSubset<T, SatelliteProjectFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SatelliteProjectClient<$Result.GetResult<Prisma.$SatelliteProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SatelliteProject that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteProjectFindFirstArgs} args - Arguments to find a SatelliteProject
     * @example
     * // Get one SatelliteProject
     * const satelliteProject = await prisma.satelliteProject.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SatelliteProjectFindFirstArgs>(args?: SelectSubset<T, SatelliteProjectFindFirstArgs<ExtArgs>>): Prisma__SatelliteProjectClient<$Result.GetResult<Prisma.$SatelliteProjectPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SatelliteProject that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteProjectFindFirstOrThrowArgs} args - Arguments to find a SatelliteProject
     * @example
     * // Get one SatelliteProject
     * const satelliteProject = await prisma.satelliteProject.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SatelliteProjectFindFirstOrThrowArgs>(args?: SelectSubset<T, SatelliteProjectFindFirstOrThrowArgs<ExtArgs>>): Prisma__SatelliteProjectClient<$Result.GetResult<Prisma.$SatelliteProjectPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SatelliteProjects that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteProjectFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SatelliteProjects
     * const satelliteProjects = await prisma.satelliteProject.findMany()
     * 
     * // Get first 10 SatelliteProjects
     * const satelliteProjects = await prisma.satelliteProject.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const satelliteProjectWithIdOnly = await prisma.satelliteProject.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SatelliteProjectFindManyArgs>(args?: SelectSubset<T, SatelliteProjectFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SatelliteProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SatelliteProject.
     * @param {SatelliteProjectCreateArgs} args - Arguments to create a SatelliteProject.
     * @example
     * // Create one SatelliteProject
     * const SatelliteProject = await prisma.satelliteProject.create({
     *   data: {
     *     // ... data to create a SatelliteProject
     *   }
     * })
     * 
     */
    create<T extends SatelliteProjectCreateArgs>(args: SelectSubset<T, SatelliteProjectCreateArgs<ExtArgs>>): Prisma__SatelliteProjectClient<$Result.GetResult<Prisma.$SatelliteProjectPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SatelliteProjects.
     * @param {SatelliteProjectCreateManyArgs} args - Arguments to create many SatelliteProjects.
     * @example
     * // Create many SatelliteProjects
     * const satelliteProject = await prisma.satelliteProject.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SatelliteProjectCreateManyArgs>(args?: SelectSubset<T, SatelliteProjectCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SatelliteProjects and returns the data saved in the database.
     * @param {SatelliteProjectCreateManyAndReturnArgs} args - Arguments to create many SatelliteProjects.
     * @example
     * // Create many SatelliteProjects
     * const satelliteProject = await prisma.satelliteProject.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SatelliteProjects and only return the `id`
     * const satelliteProjectWithIdOnly = await prisma.satelliteProject.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SatelliteProjectCreateManyAndReturnArgs>(args?: SelectSubset<T, SatelliteProjectCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SatelliteProjectPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SatelliteProject.
     * @param {SatelliteProjectDeleteArgs} args - Arguments to delete one SatelliteProject.
     * @example
     * // Delete one SatelliteProject
     * const SatelliteProject = await prisma.satelliteProject.delete({
     *   where: {
     *     // ... filter to delete one SatelliteProject
     *   }
     * })
     * 
     */
    delete<T extends SatelliteProjectDeleteArgs>(args: SelectSubset<T, SatelliteProjectDeleteArgs<ExtArgs>>): Prisma__SatelliteProjectClient<$Result.GetResult<Prisma.$SatelliteProjectPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SatelliteProject.
     * @param {SatelliteProjectUpdateArgs} args - Arguments to update one SatelliteProject.
     * @example
     * // Update one SatelliteProject
     * const satelliteProject = await prisma.satelliteProject.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SatelliteProjectUpdateArgs>(args: SelectSubset<T, SatelliteProjectUpdateArgs<ExtArgs>>): Prisma__SatelliteProjectClient<$Result.GetResult<Prisma.$SatelliteProjectPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SatelliteProjects.
     * @param {SatelliteProjectDeleteManyArgs} args - Arguments to filter SatelliteProjects to delete.
     * @example
     * // Delete a few SatelliteProjects
     * const { count } = await prisma.satelliteProject.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SatelliteProjectDeleteManyArgs>(args?: SelectSubset<T, SatelliteProjectDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SatelliteProjects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteProjectUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SatelliteProjects
     * const satelliteProject = await prisma.satelliteProject.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SatelliteProjectUpdateManyArgs>(args: SelectSubset<T, SatelliteProjectUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SatelliteProjects and returns the data updated in the database.
     * @param {SatelliteProjectUpdateManyAndReturnArgs} args - Arguments to update many SatelliteProjects.
     * @example
     * // Update many SatelliteProjects
     * const satelliteProject = await prisma.satelliteProject.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SatelliteProjects and only return the `id`
     * const satelliteProjectWithIdOnly = await prisma.satelliteProject.updateManyAndReturn({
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
    updateManyAndReturn<T extends SatelliteProjectUpdateManyAndReturnArgs>(args: SelectSubset<T, SatelliteProjectUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SatelliteProjectPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SatelliteProject.
     * @param {SatelliteProjectUpsertArgs} args - Arguments to update or create a SatelliteProject.
     * @example
     * // Update or create a SatelliteProject
     * const satelliteProject = await prisma.satelliteProject.upsert({
     *   create: {
     *     // ... data to create a SatelliteProject
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SatelliteProject we want to update
     *   }
     * })
     */
    upsert<T extends SatelliteProjectUpsertArgs>(args: SelectSubset<T, SatelliteProjectUpsertArgs<ExtArgs>>): Prisma__SatelliteProjectClient<$Result.GetResult<Prisma.$SatelliteProjectPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SatelliteProjects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteProjectCountArgs} args - Arguments to filter SatelliteProjects to count.
     * @example
     * // Count the number of SatelliteProjects
     * const count = await prisma.satelliteProject.count({
     *   where: {
     *     // ... the filter for the SatelliteProjects we want to count
     *   }
     * })
    **/
    count<T extends SatelliteProjectCountArgs>(
      args?: Subset<T, SatelliteProjectCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SatelliteProjectCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SatelliteProject.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteProjectAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SatelliteProjectAggregateArgs>(args: Subset<T, SatelliteProjectAggregateArgs>): Prisma.PrismaPromise<GetSatelliteProjectAggregateType<T>>

    /**
     * Group by SatelliteProject.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteProjectGroupByArgs} args - Group by arguments.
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
      T extends SatelliteProjectGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SatelliteProjectGroupByArgs['orderBy'] }
        : { orderBy?: SatelliteProjectGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SatelliteProjectGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSatelliteProjectGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SatelliteProject model
   */
  readonly fields: SatelliteProjectFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SatelliteProject.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SatelliteProjectClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    events<T extends SatelliteProject$eventsArgs<ExtArgs> = {}>(args?: Subset<T, SatelliteProject$eventsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SatelliteEventLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the SatelliteProject model
   */
  interface SatelliteProjectFieldRefs {
    readonly id: FieldRef<"SatelliteProject", 'String'>
    readonly slug: FieldRef<"SatelliteProject", 'String'>
    readonly name: FieldRef<"SatelliteProject", 'String'>
    readonly domain: FieldRef<"SatelliteProject", 'String'>
    readonly apiKeyHash: FieldRef<"SatelliteProject", 'String'>
    readonly webhookSecret: FieldRef<"SatelliteProject", 'String'>
    readonly isActive: FieldRef<"SatelliteProject", 'Boolean'>
    readonly preset: FieldRef<"SatelliteProject", 'String'>
    readonly healthStatus: FieldRef<"SatelliteProject", 'HealthStatus'>
    readonly lastHeartbeatAt: FieldRef<"SatelliteProject", 'DateTime'>
    readonly dbLatencyMs: FieldRef<"SatelliteProject", 'Int'>
    readonly currentReleaseSha: FieldRef<"SatelliteProject", 'String'>
    readonly createdAt: FieldRef<"SatelliteProject", 'DateTime'>
    readonly updatedAt: FieldRef<"SatelliteProject", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SatelliteProject findUnique
   */
  export type SatelliteProjectFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProject
     */
    select?: SatelliteProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteProject
     */
    omit?: SatelliteProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteProjectInclude<ExtArgs> | null
    /**
     * Filter, which SatelliteProject to fetch.
     */
    where: SatelliteProjectWhereUniqueInput
  }

  /**
   * SatelliteProject findUniqueOrThrow
   */
  export type SatelliteProjectFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProject
     */
    select?: SatelliteProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteProject
     */
    omit?: SatelliteProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteProjectInclude<ExtArgs> | null
    /**
     * Filter, which SatelliteProject to fetch.
     */
    where: SatelliteProjectWhereUniqueInput
  }

  /**
   * SatelliteProject findFirst
   */
  export type SatelliteProjectFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProject
     */
    select?: SatelliteProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteProject
     */
    omit?: SatelliteProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteProjectInclude<ExtArgs> | null
    /**
     * Filter, which SatelliteProject to fetch.
     */
    where?: SatelliteProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SatelliteProjects to fetch.
     */
    orderBy?: SatelliteProjectOrderByWithRelationInput | SatelliteProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SatelliteProjects.
     */
    cursor?: SatelliteProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SatelliteProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SatelliteProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SatelliteProjects.
     */
    distinct?: SatelliteProjectScalarFieldEnum | SatelliteProjectScalarFieldEnum[]
  }

  /**
   * SatelliteProject findFirstOrThrow
   */
  export type SatelliteProjectFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProject
     */
    select?: SatelliteProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteProject
     */
    omit?: SatelliteProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteProjectInclude<ExtArgs> | null
    /**
     * Filter, which SatelliteProject to fetch.
     */
    where?: SatelliteProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SatelliteProjects to fetch.
     */
    orderBy?: SatelliteProjectOrderByWithRelationInput | SatelliteProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SatelliteProjects.
     */
    cursor?: SatelliteProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SatelliteProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SatelliteProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SatelliteProjects.
     */
    distinct?: SatelliteProjectScalarFieldEnum | SatelliteProjectScalarFieldEnum[]
  }

  /**
   * SatelliteProject findMany
   */
  export type SatelliteProjectFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProject
     */
    select?: SatelliteProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteProject
     */
    omit?: SatelliteProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteProjectInclude<ExtArgs> | null
    /**
     * Filter, which SatelliteProjects to fetch.
     */
    where?: SatelliteProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SatelliteProjects to fetch.
     */
    orderBy?: SatelliteProjectOrderByWithRelationInput | SatelliteProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SatelliteProjects.
     */
    cursor?: SatelliteProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SatelliteProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SatelliteProjects.
     */
    skip?: number
    distinct?: SatelliteProjectScalarFieldEnum | SatelliteProjectScalarFieldEnum[]
  }

  /**
   * SatelliteProject create
   */
  export type SatelliteProjectCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProject
     */
    select?: SatelliteProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteProject
     */
    omit?: SatelliteProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteProjectInclude<ExtArgs> | null
    /**
     * The data needed to create a SatelliteProject.
     */
    data: XOR<SatelliteProjectCreateInput, SatelliteProjectUncheckedCreateInput>
  }

  /**
   * SatelliteProject createMany
   */
  export type SatelliteProjectCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SatelliteProjects.
     */
    data: SatelliteProjectCreateManyInput | SatelliteProjectCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SatelliteProject createManyAndReturn
   */
  export type SatelliteProjectCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProject
     */
    select?: SatelliteProjectSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteProject
     */
    omit?: SatelliteProjectOmit<ExtArgs> | null
    /**
     * The data used to create many SatelliteProjects.
     */
    data: SatelliteProjectCreateManyInput | SatelliteProjectCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SatelliteProject update
   */
  export type SatelliteProjectUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProject
     */
    select?: SatelliteProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteProject
     */
    omit?: SatelliteProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteProjectInclude<ExtArgs> | null
    /**
     * The data needed to update a SatelliteProject.
     */
    data: XOR<SatelliteProjectUpdateInput, SatelliteProjectUncheckedUpdateInput>
    /**
     * Choose, which SatelliteProject to update.
     */
    where: SatelliteProjectWhereUniqueInput
  }

  /**
   * SatelliteProject updateMany
   */
  export type SatelliteProjectUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SatelliteProjects.
     */
    data: XOR<SatelliteProjectUpdateManyMutationInput, SatelliteProjectUncheckedUpdateManyInput>
    /**
     * Filter which SatelliteProjects to update
     */
    where?: SatelliteProjectWhereInput
    /**
     * Limit how many SatelliteProjects to update.
     */
    limit?: number
  }

  /**
   * SatelliteProject updateManyAndReturn
   */
  export type SatelliteProjectUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProject
     */
    select?: SatelliteProjectSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteProject
     */
    omit?: SatelliteProjectOmit<ExtArgs> | null
    /**
     * The data used to update SatelliteProjects.
     */
    data: XOR<SatelliteProjectUpdateManyMutationInput, SatelliteProjectUncheckedUpdateManyInput>
    /**
     * Filter which SatelliteProjects to update
     */
    where?: SatelliteProjectWhereInput
    /**
     * Limit how many SatelliteProjects to update.
     */
    limit?: number
  }

  /**
   * SatelliteProject upsert
   */
  export type SatelliteProjectUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProject
     */
    select?: SatelliteProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteProject
     */
    omit?: SatelliteProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteProjectInclude<ExtArgs> | null
    /**
     * The filter to search for the SatelliteProject to update in case it exists.
     */
    where: SatelliteProjectWhereUniqueInput
    /**
     * In case the SatelliteProject found by the `where` argument doesn't exist, create a new SatelliteProject with this data.
     */
    create: XOR<SatelliteProjectCreateInput, SatelliteProjectUncheckedCreateInput>
    /**
     * In case the SatelliteProject was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SatelliteProjectUpdateInput, SatelliteProjectUncheckedUpdateInput>
  }

  /**
   * SatelliteProject delete
   */
  export type SatelliteProjectDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProject
     */
    select?: SatelliteProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteProject
     */
    omit?: SatelliteProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteProjectInclude<ExtArgs> | null
    /**
     * Filter which SatelliteProject to delete.
     */
    where: SatelliteProjectWhereUniqueInput
  }

  /**
   * SatelliteProject deleteMany
   */
  export type SatelliteProjectDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SatelliteProjects to delete
     */
    where?: SatelliteProjectWhereInput
    /**
     * Limit how many SatelliteProjects to delete.
     */
    limit?: number
  }

  /**
   * SatelliteProject.events
   */
  export type SatelliteProject$eventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogInclude<ExtArgs> | null
    where?: SatelliteEventLogWhereInput
    orderBy?: SatelliteEventLogOrderByWithRelationInput | SatelliteEventLogOrderByWithRelationInput[]
    cursor?: SatelliteEventLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SatelliteEventLogScalarFieldEnum | SatelliteEventLogScalarFieldEnum[]
  }

  /**
   * SatelliteProject without action
   */
  export type SatelliteProjectDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteProject
     */
    select?: SatelliteProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteProject
     */
    omit?: SatelliteProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteProjectInclude<ExtArgs> | null
  }


  /**
   * Model SatelliteEventLog
   */

  export type AggregateSatelliteEventLog = {
    _count: SatelliteEventLogCountAggregateOutputType | null
    _min: SatelliteEventLogMinAggregateOutputType | null
    _max: SatelliteEventLogMaxAggregateOutputType | null
  }

  export type SatelliteEventLogMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    eventType: string | null
    severity: string | null
    nonce: string | null
    isResolved: boolean | null
    createdAt: Date | null
  }

  export type SatelliteEventLogMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    eventType: string | null
    severity: string | null
    nonce: string | null
    isResolved: boolean | null
    createdAt: Date | null
  }

  export type SatelliteEventLogCountAggregateOutputType = {
    id: number
    projectId: number
    eventType: number
    severity: number
    payloadJson: number
    nonce: number
    isResolved: number
    createdAt: number
    _all: number
  }


  export type SatelliteEventLogMinAggregateInputType = {
    id?: true
    projectId?: true
    eventType?: true
    severity?: true
    nonce?: true
    isResolved?: true
    createdAt?: true
  }

  export type SatelliteEventLogMaxAggregateInputType = {
    id?: true
    projectId?: true
    eventType?: true
    severity?: true
    nonce?: true
    isResolved?: true
    createdAt?: true
  }

  export type SatelliteEventLogCountAggregateInputType = {
    id?: true
    projectId?: true
    eventType?: true
    severity?: true
    payloadJson?: true
    nonce?: true
    isResolved?: true
    createdAt?: true
    _all?: true
  }

  export type SatelliteEventLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SatelliteEventLog to aggregate.
     */
    where?: SatelliteEventLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SatelliteEventLogs to fetch.
     */
    orderBy?: SatelliteEventLogOrderByWithRelationInput | SatelliteEventLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SatelliteEventLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SatelliteEventLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SatelliteEventLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SatelliteEventLogs
    **/
    _count?: true | SatelliteEventLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SatelliteEventLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SatelliteEventLogMaxAggregateInputType
  }

  export type GetSatelliteEventLogAggregateType<T extends SatelliteEventLogAggregateArgs> = {
        [P in keyof T & keyof AggregateSatelliteEventLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSatelliteEventLog[P]>
      : GetScalarType<T[P], AggregateSatelliteEventLog[P]>
  }




  export type SatelliteEventLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SatelliteEventLogWhereInput
    orderBy?: SatelliteEventLogOrderByWithAggregationInput | SatelliteEventLogOrderByWithAggregationInput[]
    by: SatelliteEventLogScalarFieldEnum[] | SatelliteEventLogScalarFieldEnum
    having?: SatelliteEventLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SatelliteEventLogCountAggregateInputType | true
    _min?: SatelliteEventLogMinAggregateInputType
    _max?: SatelliteEventLogMaxAggregateInputType
  }

  export type SatelliteEventLogGroupByOutputType = {
    id: string
    projectId: string
    eventType: string
    severity: string
    payloadJson: JsonValue
    nonce: string
    isResolved: boolean
    createdAt: Date
    _count: SatelliteEventLogCountAggregateOutputType | null
    _min: SatelliteEventLogMinAggregateOutputType | null
    _max: SatelliteEventLogMaxAggregateOutputType | null
  }

  type GetSatelliteEventLogGroupByPayload<T extends SatelliteEventLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SatelliteEventLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SatelliteEventLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SatelliteEventLogGroupByOutputType[P]>
            : GetScalarType<T[P], SatelliteEventLogGroupByOutputType[P]>
        }
      >
    >


  export type SatelliteEventLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    eventType?: boolean
    severity?: boolean
    payloadJson?: boolean
    nonce?: boolean
    isResolved?: boolean
    createdAt?: boolean
    project?: boolean | SatelliteProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["satelliteEventLog"]>

  export type SatelliteEventLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    eventType?: boolean
    severity?: boolean
    payloadJson?: boolean
    nonce?: boolean
    isResolved?: boolean
    createdAt?: boolean
    project?: boolean | SatelliteProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["satelliteEventLog"]>

  export type SatelliteEventLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    eventType?: boolean
    severity?: boolean
    payloadJson?: boolean
    nonce?: boolean
    isResolved?: boolean
    createdAt?: boolean
    project?: boolean | SatelliteProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["satelliteEventLog"]>

  export type SatelliteEventLogSelectScalar = {
    id?: boolean
    projectId?: boolean
    eventType?: boolean
    severity?: boolean
    payloadJson?: boolean
    nonce?: boolean
    isResolved?: boolean
    createdAt?: boolean
  }

  export type SatelliteEventLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "eventType" | "severity" | "payloadJson" | "nonce" | "isResolved" | "createdAt", ExtArgs["result"]["satelliteEventLog"]>
  export type SatelliteEventLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | SatelliteProjectDefaultArgs<ExtArgs>
  }
  export type SatelliteEventLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | SatelliteProjectDefaultArgs<ExtArgs>
  }
  export type SatelliteEventLogIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | SatelliteProjectDefaultArgs<ExtArgs>
  }

  export type $SatelliteEventLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SatelliteEventLog"
    objects: {
      project: Prisma.$SatelliteProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      eventType: string
      severity: string
      payloadJson: Prisma.JsonValue
      nonce: string
      isResolved: boolean
      createdAt: Date
    }, ExtArgs["result"]["satelliteEventLog"]>
    composites: {}
  }

  type SatelliteEventLogGetPayload<S extends boolean | null | undefined | SatelliteEventLogDefaultArgs> = $Result.GetResult<Prisma.$SatelliteEventLogPayload, S>

  type SatelliteEventLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SatelliteEventLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SatelliteEventLogCountAggregateInputType | true
    }

  export interface SatelliteEventLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SatelliteEventLog'], meta: { name: 'SatelliteEventLog' } }
    /**
     * Find zero or one SatelliteEventLog that matches the filter.
     * @param {SatelliteEventLogFindUniqueArgs} args - Arguments to find a SatelliteEventLog
     * @example
     * // Get one SatelliteEventLog
     * const satelliteEventLog = await prisma.satelliteEventLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SatelliteEventLogFindUniqueArgs>(args: SelectSubset<T, SatelliteEventLogFindUniqueArgs<ExtArgs>>): Prisma__SatelliteEventLogClient<$Result.GetResult<Prisma.$SatelliteEventLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SatelliteEventLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SatelliteEventLogFindUniqueOrThrowArgs} args - Arguments to find a SatelliteEventLog
     * @example
     * // Get one SatelliteEventLog
     * const satelliteEventLog = await prisma.satelliteEventLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SatelliteEventLogFindUniqueOrThrowArgs>(args: SelectSubset<T, SatelliteEventLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SatelliteEventLogClient<$Result.GetResult<Prisma.$SatelliteEventLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SatelliteEventLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteEventLogFindFirstArgs} args - Arguments to find a SatelliteEventLog
     * @example
     * // Get one SatelliteEventLog
     * const satelliteEventLog = await prisma.satelliteEventLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SatelliteEventLogFindFirstArgs>(args?: SelectSubset<T, SatelliteEventLogFindFirstArgs<ExtArgs>>): Prisma__SatelliteEventLogClient<$Result.GetResult<Prisma.$SatelliteEventLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SatelliteEventLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteEventLogFindFirstOrThrowArgs} args - Arguments to find a SatelliteEventLog
     * @example
     * // Get one SatelliteEventLog
     * const satelliteEventLog = await prisma.satelliteEventLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SatelliteEventLogFindFirstOrThrowArgs>(args?: SelectSubset<T, SatelliteEventLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__SatelliteEventLogClient<$Result.GetResult<Prisma.$SatelliteEventLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SatelliteEventLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteEventLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SatelliteEventLogs
     * const satelliteEventLogs = await prisma.satelliteEventLog.findMany()
     * 
     * // Get first 10 SatelliteEventLogs
     * const satelliteEventLogs = await prisma.satelliteEventLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const satelliteEventLogWithIdOnly = await prisma.satelliteEventLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SatelliteEventLogFindManyArgs>(args?: SelectSubset<T, SatelliteEventLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SatelliteEventLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SatelliteEventLog.
     * @param {SatelliteEventLogCreateArgs} args - Arguments to create a SatelliteEventLog.
     * @example
     * // Create one SatelliteEventLog
     * const SatelliteEventLog = await prisma.satelliteEventLog.create({
     *   data: {
     *     // ... data to create a SatelliteEventLog
     *   }
     * })
     * 
     */
    create<T extends SatelliteEventLogCreateArgs>(args: SelectSubset<T, SatelliteEventLogCreateArgs<ExtArgs>>): Prisma__SatelliteEventLogClient<$Result.GetResult<Prisma.$SatelliteEventLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SatelliteEventLogs.
     * @param {SatelliteEventLogCreateManyArgs} args - Arguments to create many SatelliteEventLogs.
     * @example
     * // Create many SatelliteEventLogs
     * const satelliteEventLog = await prisma.satelliteEventLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SatelliteEventLogCreateManyArgs>(args?: SelectSubset<T, SatelliteEventLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SatelliteEventLogs and returns the data saved in the database.
     * @param {SatelliteEventLogCreateManyAndReturnArgs} args - Arguments to create many SatelliteEventLogs.
     * @example
     * // Create many SatelliteEventLogs
     * const satelliteEventLog = await prisma.satelliteEventLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SatelliteEventLogs and only return the `id`
     * const satelliteEventLogWithIdOnly = await prisma.satelliteEventLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SatelliteEventLogCreateManyAndReturnArgs>(args?: SelectSubset<T, SatelliteEventLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SatelliteEventLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SatelliteEventLog.
     * @param {SatelliteEventLogDeleteArgs} args - Arguments to delete one SatelliteEventLog.
     * @example
     * // Delete one SatelliteEventLog
     * const SatelliteEventLog = await prisma.satelliteEventLog.delete({
     *   where: {
     *     // ... filter to delete one SatelliteEventLog
     *   }
     * })
     * 
     */
    delete<T extends SatelliteEventLogDeleteArgs>(args: SelectSubset<T, SatelliteEventLogDeleteArgs<ExtArgs>>): Prisma__SatelliteEventLogClient<$Result.GetResult<Prisma.$SatelliteEventLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SatelliteEventLog.
     * @param {SatelliteEventLogUpdateArgs} args - Arguments to update one SatelliteEventLog.
     * @example
     * // Update one SatelliteEventLog
     * const satelliteEventLog = await prisma.satelliteEventLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SatelliteEventLogUpdateArgs>(args: SelectSubset<T, SatelliteEventLogUpdateArgs<ExtArgs>>): Prisma__SatelliteEventLogClient<$Result.GetResult<Prisma.$SatelliteEventLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SatelliteEventLogs.
     * @param {SatelliteEventLogDeleteManyArgs} args - Arguments to filter SatelliteEventLogs to delete.
     * @example
     * // Delete a few SatelliteEventLogs
     * const { count } = await prisma.satelliteEventLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SatelliteEventLogDeleteManyArgs>(args?: SelectSubset<T, SatelliteEventLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SatelliteEventLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteEventLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SatelliteEventLogs
     * const satelliteEventLog = await prisma.satelliteEventLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SatelliteEventLogUpdateManyArgs>(args: SelectSubset<T, SatelliteEventLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SatelliteEventLogs and returns the data updated in the database.
     * @param {SatelliteEventLogUpdateManyAndReturnArgs} args - Arguments to update many SatelliteEventLogs.
     * @example
     * // Update many SatelliteEventLogs
     * const satelliteEventLog = await prisma.satelliteEventLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SatelliteEventLogs and only return the `id`
     * const satelliteEventLogWithIdOnly = await prisma.satelliteEventLog.updateManyAndReturn({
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
    updateManyAndReturn<T extends SatelliteEventLogUpdateManyAndReturnArgs>(args: SelectSubset<T, SatelliteEventLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SatelliteEventLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SatelliteEventLog.
     * @param {SatelliteEventLogUpsertArgs} args - Arguments to update or create a SatelliteEventLog.
     * @example
     * // Update or create a SatelliteEventLog
     * const satelliteEventLog = await prisma.satelliteEventLog.upsert({
     *   create: {
     *     // ... data to create a SatelliteEventLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SatelliteEventLog we want to update
     *   }
     * })
     */
    upsert<T extends SatelliteEventLogUpsertArgs>(args: SelectSubset<T, SatelliteEventLogUpsertArgs<ExtArgs>>): Prisma__SatelliteEventLogClient<$Result.GetResult<Prisma.$SatelliteEventLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SatelliteEventLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteEventLogCountArgs} args - Arguments to filter SatelliteEventLogs to count.
     * @example
     * // Count the number of SatelliteEventLogs
     * const count = await prisma.satelliteEventLog.count({
     *   where: {
     *     // ... the filter for the SatelliteEventLogs we want to count
     *   }
     * })
    **/
    count<T extends SatelliteEventLogCountArgs>(
      args?: Subset<T, SatelliteEventLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SatelliteEventLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SatelliteEventLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteEventLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SatelliteEventLogAggregateArgs>(args: Subset<T, SatelliteEventLogAggregateArgs>): Prisma.PrismaPromise<GetSatelliteEventLogAggregateType<T>>

    /**
     * Group by SatelliteEventLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SatelliteEventLogGroupByArgs} args - Group by arguments.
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
      T extends SatelliteEventLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SatelliteEventLogGroupByArgs['orderBy'] }
        : { orderBy?: SatelliteEventLogGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SatelliteEventLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSatelliteEventLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SatelliteEventLog model
   */
  readonly fields: SatelliteEventLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SatelliteEventLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SatelliteEventLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends SatelliteProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SatelliteProjectDefaultArgs<ExtArgs>>): Prisma__SatelliteProjectClient<$Result.GetResult<Prisma.$SatelliteProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the SatelliteEventLog model
   */
  interface SatelliteEventLogFieldRefs {
    readonly id: FieldRef<"SatelliteEventLog", 'String'>
    readonly projectId: FieldRef<"SatelliteEventLog", 'String'>
    readonly eventType: FieldRef<"SatelliteEventLog", 'String'>
    readonly severity: FieldRef<"SatelliteEventLog", 'String'>
    readonly payloadJson: FieldRef<"SatelliteEventLog", 'Json'>
    readonly nonce: FieldRef<"SatelliteEventLog", 'String'>
    readonly isResolved: FieldRef<"SatelliteEventLog", 'Boolean'>
    readonly createdAt: FieldRef<"SatelliteEventLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SatelliteEventLog findUnique
   */
  export type SatelliteEventLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogInclude<ExtArgs> | null
    /**
     * Filter, which SatelliteEventLog to fetch.
     */
    where: SatelliteEventLogWhereUniqueInput
  }

  /**
   * SatelliteEventLog findUniqueOrThrow
   */
  export type SatelliteEventLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogInclude<ExtArgs> | null
    /**
     * Filter, which SatelliteEventLog to fetch.
     */
    where: SatelliteEventLogWhereUniqueInput
  }

  /**
   * SatelliteEventLog findFirst
   */
  export type SatelliteEventLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogInclude<ExtArgs> | null
    /**
     * Filter, which SatelliteEventLog to fetch.
     */
    where?: SatelliteEventLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SatelliteEventLogs to fetch.
     */
    orderBy?: SatelliteEventLogOrderByWithRelationInput | SatelliteEventLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SatelliteEventLogs.
     */
    cursor?: SatelliteEventLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SatelliteEventLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SatelliteEventLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SatelliteEventLogs.
     */
    distinct?: SatelliteEventLogScalarFieldEnum | SatelliteEventLogScalarFieldEnum[]
  }

  /**
   * SatelliteEventLog findFirstOrThrow
   */
  export type SatelliteEventLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogInclude<ExtArgs> | null
    /**
     * Filter, which SatelliteEventLog to fetch.
     */
    where?: SatelliteEventLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SatelliteEventLogs to fetch.
     */
    orderBy?: SatelliteEventLogOrderByWithRelationInput | SatelliteEventLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SatelliteEventLogs.
     */
    cursor?: SatelliteEventLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SatelliteEventLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SatelliteEventLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SatelliteEventLogs.
     */
    distinct?: SatelliteEventLogScalarFieldEnum | SatelliteEventLogScalarFieldEnum[]
  }

  /**
   * SatelliteEventLog findMany
   */
  export type SatelliteEventLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogInclude<ExtArgs> | null
    /**
     * Filter, which SatelliteEventLogs to fetch.
     */
    where?: SatelliteEventLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SatelliteEventLogs to fetch.
     */
    orderBy?: SatelliteEventLogOrderByWithRelationInput | SatelliteEventLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SatelliteEventLogs.
     */
    cursor?: SatelliteEventLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SatelliteEventLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SatelliteEventLogs.
     */
    skip?: number
    distinct?: SatelliteEventLogScalarFieldEnum | SatelliteEventLogScalarFieldEnum[]
  }

  /**
   * SatelliteEventLog create
   */
  export type SatelliteEventLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogInclude<ExtArgs> | null
    /**
     * The data needed to create a SatelliteEventLog.
     */
    data: XOR<SatelliteEventLogCreateInput, SatelliteEventLogUncheckedCreateInput>
  }

  /**
   * SatelliteEventLog createMany
   */
  export type SatelliteEventLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SatelliteEventLogs.
     */
    data: SatelliteEventLogCreateManyInput | SatelliteEventLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SatelliteEventLog createManyAndReturn
   */
  export type SatelliteEventLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * The data used to create many SatelliteEventLogs.
     */
    data: SatelliteEventLogCreateManyInput | SatelliteEventLogCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SatelliteEventLog update
   */
  export type SatelliteEventLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogInclude<ExtArgs> | null
    /**
     * The data needed to update a SatelliteEventLog.
     */
    data: XOR<SatelliteEventLogUpdateInput, SatelliteEventLogUncheckedUpdateInput>
    /**
     * Choose, which SatelliteEventLog to update.
     */
    where: SatelliteEventLogWhereUniqueInput
  }

  /**
   * SatelliteEventLog updateMany
   */
  export type SatelliteEventLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SatelliteEventLogs.
     */
    data: XOR<SatelliteEventLogUpdateManyMutationInput, SatelliteEventLogUncheckedUpdateManyInput>
    /**
     * Filter which SatelliteEventLogs to update
     */
    where?: SatelliteEventLogWhereInput
    /**
     * Limit how many SatelliteEventLogs to update.
     */
    limit?: number
  }

  /**
   * SatelliteEventLog updateManyAndReturn
   */
  export type SatelliteEventLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * The data used to update SatelliteEventLogs.
     */
    data: XOR<SatelliteEventLogUpdateManyMutationInput, SatelliteEventLogUncheckedUpdateManyInput>
    /**
     * Filter which SatelliteEventLogs to update
     */
    where?: SatelliteEventLogWhereInput
    /**
     * Limit how many SatelliteEventLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SatelliteEventLog upsert
   */
  export type SatelliteEventLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogInclude<ExtArgs> | null
    /**
     * The filter to search for the SatelliteEventLog to update in case it exists.
     */
    where: SatelliteEventLogWhereUniqueInput
    /**
     * In case the SatelliteEventLog found by the `where` argument doesn't exist, create a new SatelliteEventLog with this data.
     */
    create: XOR<SatelliteEventLogCreateInput, SatelliteEventLogUncheckedCreateInput>
    /**
     * In case the SatelliteEventLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SatelliteEventLogUpdateInput, SatelliteEventLogUncheckedUpdateInput>
  }

  /**
   * SatelliteEventLog delete
   */
  export type SatelliteEventLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogInclude<ExtArgs> | null
    /**
     * Filter which SatelliteEventLog to delete.
     */
    where: SatelliteEventLogWhereUniqueInput
  }

  /**
   * SatelliteEventLog deleteMany
   */
  export type SatelliteEventLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SatelliteEventLogs to delete
     */
    where?: SatelliteEventLogWhereInput
    /**
     * Limit how many SatelliteEventLogs to delete.
     */
    limit?: number
  }

  /**
   * SatelliteEventLog without action
   */
  export type SatelliteEventLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SatelliteEventLog
     */
    select?: SatelliteEventLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SatelliteEventLog
     */
    omit?: SatelliteEventLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SatelliteEventLogInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const PostScalarFieldEnum: {
    id: 'id',
    name: 'name',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    createdById: 'createdById'
  };

  export type PostScalarFieldEnum = (typeof PostScalarFieldEnum)[keyof typeof PostScalarFieldEnum]


  export const AccountScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    type: 'type',
    provider: 'provider',
    providerAccountId: 'providerAccountId',
    refresh_token: 'refresh_token',
    access_token: 'access_token',
    expires_at: 'expires_at',
    token_type: 'token_type',
    scope: 'scope',
    id_token: 'id_token',
    session_state: 'session_state',
    refresh_token_expires_in: 'refresh_token_expires_in'
  };

  export type AccountScalarFieldEnum = (typeof AccountScalarFieldEnum)[keyof typeof AccountScalarFieldEnum]


  export const SessionScalarFieldEnum: {
    id: 'id',
    sessionToken: 'sessionToken',
    userId: 'userId',
    expires: 'expires'
  };

  export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    emailVerified: 'emailVerified',
    image: 'image'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const VerificationTokenScalarFieldEnum: {
    identifier: 'identifier',
    token: 'token',
    expires: 'expires'
  };

  export type VerificationTokenScalarFieldEnum = (typeof VerificationTokenScalarFieldEnum)[keyof typeof VerificationTokenScalarFieldEnum]


  export const ServiceCategoryScalarFieldEnum: {
    id: 'id',
    slug: 'slug',
    title: 'title',
    shortDesc: 'shortDesc',
    fullDesc: 'fullDesc',
    order: 'order',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ServiceCategoryScalarFieldEnum = (typeof ServiceCategoryScalarFieldEnum)[keyof typeof ServiceCategoryScalarFieldEnum]


  export const ServiceScalarFieldEnum: {
    id: 'id',
    slug: 'slug',
    title: 'title',
    description: 'description',
    fullContent: 'fullContent',
    features: 'features',
    priceFrom: 'priceFrom',
    priceNote: 'priceNote',
    duration: 'duration',
    isPopular: 'isPopular',
    categoryId: 'categoryId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ServiceScalarFieldEnum = (typeof ServiceScalarFieldEnum)[keyof typeof ServiceScalarFieldEnum]


  export const LeadScalarFieldEnum: {
    id: 'id',
    name: 'name',
    contact: 'contact',
    serviceSlug: 'serviceSlug',
    message: 'message',
    createdAt: 'createdAt'
  };

  export type LeadScalarFieldEnum = (typeof LeadScalarFieldEnum)[keyof typeof LeadScalarFieldEnum]


  export const Taxonomy_nodesScalarFieldEnum: {
    uid: 'uid',
    primary_parent_uid: 'primary_parent_uid',
    secondary_parent_uids: 'secondary_parent_uids',
    tree_path: 'tree_path',
    level: 'level',
    node_type: 'node_type',
    version_added: 'version_added',
    lifecycle_stage: 'lifecycle_stage',
    replaced_by_uid: 'replaced_by_uid',
    review_date: 'review_date',
    slug: 'slug',
    title: 'title',
    semantic_summary: 'semantic_summary',
    synonyms: 'synonyms',
    negative_keywords: 'negative_keywords',
    artifact: 'artifact',
    kpi: 'kpi',
    pricing_model: 'pricing_model',
    tier: 'tier',
    allowed_facets: 'allowed_facets',
    prerequisite_uids: 'prerequisite_uids',
    upsell_uids: 'upsell_uids',
    includes_uids: 'includes_uids',
    price_from_kopecks: 'price_from_kopecks',
    duration_days: 'duration_days',
    is_featured: 'is_featured',
    created_at: 'created_at',
    updated_at: 'updated_at',
    sort_order: 'sort_order',
    deleted_at: 'deleted_at',
    seo_title: 'seo_title',
    seo_description: 'seo_description',
    og_image: 'og_image',
    no_index: 'no_index'
  };

  export type Taxonomy_nodesScalarFieldEnum = (typeof Taxonomy_nodesScalarFieldEnum)[keyof typeof Taxonomy_nodesScalarFieldEnum]


  export const ConsentLogScalarFieldEnum: {
    id: 'id',
    subject: 'subject',
    purpose: 'purpose',
    documentVersion: 'documentVersion',
    createdAt: 'createdAt'
  };

  export type ConsentLogScalarFieldEnum = (typeof ConsentLogScalarFieldEnum)[keyof typeof ConsentLogScalarFieldEnum]


  export const LeadOutboxScalarFieldEnum: {
    id: 'id',
    leadId: 'leadId',
    status: 'status',
    attempts: 'attempts',
    availableAt: 'availableAt',
    processedAt: 'processedAt',
    lastError: 'lastError',
    payloadJson: 'payloadJson',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LeadOutboxScalarFieldEnum = (typeof LeadOutboxScalarFieldEnum)[keyof typeof LeadOutboxScalarFieldEnum]


  export const SatelliteProjectScalarFieldEnum: {
    id: 'id',
    slug: 'slug',
    name: 'name',
    domain: 'domain',
    apiKeyHash: 'apiKeyHash',
    webhookSecret: 'webhookSecret',
    isActive: 'isActive',
    preset: 'preset',
    healthStatus: 'healthStatus',
    lastHeartbeatAt: 'lastHeartbeatAt',
    dbLatencyMs: 'dbLatencyMs',
    currentReleaseSha: 'currentReleaseSha',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SatelliteProjectScalarFieldEnum = (typeof SatelliteProjectScalarFieldEnum)[keyof typeof SatelliteProjectScalarFieldEnum]


  export const SatelliteEventLogScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    eventType: 'eventType',
    severity: 'severity',
    payloadJson: 'payloadJson',
    nonce: 'nonce',
    isResolved: 'isResolved',
    createdAt: 'createdAt'
  };

  export type SatelliteEventLogScalarFieldEnum = (typeof SatelliteEventLogScalarFieldEnum)[keyof typeof SatelliteEventLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'HealthStatus'
   */
  export type EnumHealthStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'HealthStatus'>
    


  /**
   * Reference to a field of type 'HealthStatus[]'
   */
  export type ListEnumHealthStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'HealthStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type PostWhereInput = {
    AND?: PostWhereInput | PostWhereInput[]
    OR?: PostWhereInput[]
    NOT?: PostWhereInput | PostWhereInput[]
    id?: IntFilter<"Post"> | number
    name?: StringFilter<"Post"> | string
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    createdById?: StringFilter<"Post"> | string
    createdBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type PostOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
    createdBy?: UserOrderByWithRelationInput
  }

  export type PostWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PostWhereInput | PostWhereInput[]
    OR?: PostWhereInput[]
    NOT?: PostWhereInput | PostWhereInput[]
    name?: StringFilter<"Post"> | string
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    createdById?: StringFilter<"Post"> | string
    createdBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type PostOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
    _count?: PostCountOrderByAggregateInput
    _avg?: PostAvgOrderByAggregateInput
    _max?: PostMaxOrderByAggregateInput
    _min?: PostMinOrderByAggregateInput
    _sum?: PostSumOrderByAggregateInput
  }

  export type PostScalarWhereWithAggregatesInput = {
    AND?: PostScalarWhereWithAggregatesInput | PostScalarWhereWithAggregatesInput[]
    OR?: PostScalarWhereWithAggregatesInput[]
    NOT?: PostScalarWhereWithAggregatesInput | PostScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Post"> | number
    name?: StringWithAggregatesFilter<"Post"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Post"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Post"> | Date | string
    createdById?: StringWithAggregatesFilter<"Post"> | string
  }

  export type AccountWhereInput = {
    AND?: AccountWhereInput | AccountWhereInput[]
    OR?: AccountWhereInput[]
    NOT?: AccountWhereInput | AccountWhereInput[]
    id?: StringFilter<"Account"> | string
    userId?: StringFilter<"Account"> | string
    type?: StringFilter<"Account"> | string
    provider?: StringFilter<"Account"> | string
    providerAccountId?: StringFilter<"Account"> | string
    refresh_token?: StringNullableFilter<"Account"> | string | null
    access_token?: StringNullableFilter<"Account"> | string | null
    expires_at?: IntNullableFilter<"Account"> | number | null
    token_type?: StringNullableFilter<"Account"> | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    id_token?: StringNullableFilter<"Account"> | string | null
    session_state?: StringNullableFilter<"Account"> | string | null
    refresh_token_expires_in?: IntNullableFilter<"Account"> | number | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type AccountOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrderInput | SortOrder
    access_token?: SortOrderInput | SortOrder
    expires_at?: SortOrderInput | SortOrder
    token_type?: SortOrderInput | SortOrder
    scope?: SortOrderInput | SortOrder
    id_token?: SortOrderInput | SortOrder
    session_state?: SortOrderInput | SortOrder
    refresh_token_expires_in?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type AccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    provider_providerAccountId?: AccountProviderProviderAccountIdCompoundUniqueInput
    AND?: AccountWhereInput | AccountWhereInput[]
    OR?: AccountWhereInput[]
    NOT?: AccountWhereInput | AccountWhereInput[]
    userId?: StringFilter<"Account"> | string
    type?: StringFilter<"Account"> | string
    provider?: StringFilter<"Account"> | string
    providerAccountId?: StringFilter<"Account"> | string
    refresh_token?: StringNullableFilter<"Account"> | string | null
    access_token?: StringNullableFilter<"Account"> | string | null
    expires_at?: IntNullableFilter<"Account"> | number | null
    token_type?: StringNullableFilter<"Account"> | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    id_token?: StringNullableFilter<"Account"> | string | null
    session_state?: StringNullableFilter<"Account"> | string | null
    refresh_token_expires_in?: IntNullableFilter<"Account"> | number | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "provider_providerAccountId">

  export type AccountOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrderInput | SortOrder
    access_token?: SortOrderInput | SortOrder
    expires_at?: SortOrderInput | SortOrder
    token_type?: SortOrderInput | SortOrder
    scope?: SortOrderInput | SortOrder
    id_token?: SortOrderInput | SortOrder
    session_state?: SortOrderInput | SortOrder
    refresh_token_expires_in?: SortOrderInput | SortOrder
    _count?: AccountCountOrderByAggregateInput
    _avg?: AccountAvgOrderByAggregateInput
    _max?: AccountMaxOrderByAggregateInput
    _min?: AccountMinOrderByAggregateInput
    _sum?: AccountSumOrderByAggregateInput
  }

  export type AccountScalarWhereWithAggregatesInput = {
    AND?: AccountScalarWhereWithAggregatesInput | AccountScalarWhereWithAggregatesInput[]
    OR?: AccountScalarWhereWithAggregatesInput[]
    NOT?: AccountScalarWhereWithAggregatesInput | AccountScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Account"> | string
    userId?: StringWithAggregatesFilter<"Account"> | string
    type?: StringWithAggregatesFilter<"Account"> | string
    provider?: StringWithAggregatesFilter<"Account"> | string
    providerAccountId?: StringWithAggregatesFilter<"Account"> | string
    refresh_token?: StringNullableWithAggregatesFilter<"Account"> | string | null
    access_token?: StringNullableWithAggregatesFilter<"Account"> | string | null
    expires_at?: IntNullableWithAggregatesFilter<"Account"> | number | null
    token_type?: StringNullableWithAggregatesFilter<"Account"> | string | null
    scope?: StringNullableWithAggregatesFilter<"Account"> | string | null
    id_token?: StringNullableWithAggregatesFilter<"Account"> | string | null
    session_state?: StringNullableWithAggregatesFilter<"Account"> | string | null
    refresh_token_expires_in?: IntNullableWithAggregatesFilter<"Account"> | number | null
  }

  export type SessionWhereInput = {
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    id?: StringFilter<"Session"> | string
    sessionToken?: StringFilter<"Session"> | string
    userId?: StringFilter<"Session"> | string
    expires?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type SessionOrderByWithRelationInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type SessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    sessionToken?: string
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    userId?: StringFilter<"Session"> | string
    expires?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "sessionToken">

  export type SessionOrderByWithAggregationInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
    _count?: SessionCountOrderByAggregateInput
    _max?: SessionMaxOrderByAggregateInput
    _min?: SessionMinOrderByAggregateInput
  }

  export type SessionScalarWhereWithAggregatesInput = {
    AND?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    OR?: SessionScalarWhereWithAggregatesInput[]
    NOT?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Session"> | string
    sessionToken?: StringWithAggregatesFilter<"Session"> | string
    userId?: StringWithAggregatesFilter<"Session"> | string
    expires?: DateTimeWithAggregatesFilter<"Session"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    email?: StringNullableFilter<"User"> | string | null
    emailVerified?: DateTimeNullableFilter<"User"> | Date | string | null
    image?: StringNullableFilter<"User"> | string | null
    accounts?: AccountListRelationFilter
    sessions?: SessionListRelationFilter
    posts?: PostListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    accounts?: AccountOrderByRelationAggregateInput
    sessions?: SessionOrderByRelationAggregateInput
    posts?: PostOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringNullableFilter<"User"> | string | null
    emailVerified?: DateTimeNullableFilter<"User"> | Date | string | null
    image?: StringNullableFilter<"User"> | string | null
    accounts?: AccountListRelationFilter
    sessions?: SessionListRelationFilter
    posts?: PostListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringNullableWithAggregatesFilter<"User"> | string | null
    email?: StringNullableWithAggregatesFilter<"User"> | string | null
    emailVerified?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
    image?: StringNullableWithAggregatesFilter<"User"> | string | null
  }

  export type VerificationTokenWhereInput = {
    AND?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    OR?: VerificationTokenWhereInput[]
    NOT?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    identifier?: StringFilter<"VerificationToken"> | string
    token?: StringFilter<"VerificationToken"> | string
    expires?: DateTimeFilter<"VerificationToken"> | Date | string
  }

  export type VerificationTokenOrderByWithRelationInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type VerificationTokenWhereUniqueInput = Prisma.AtLeast<{
    token?: string
    identifier_token?: VerificationTokenIdentifierTokenCompoundUniqueInput
    AND?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    OR?: VerificationTokenWhereInput[]
    NOT?: VerificationTokenWhereInput | VerificationTokenWhereInput[]
    identifier?: StringFilter<"VerificationToken"> | string
    expires?: DateTimeFilter<"VerificationToken"> | Date | string
  }, "token" | "identifier_token">

  export type VerificationTokenOrderByWithAggregationInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
    _count?: VerificationTokenCountOrderByAggregateInput
    _max?: VerificationTokenMaxOrderByAggregateInput
    _min?: VerificationTokenMinOrderByAggregateInput
  }

  export type VerificationTokenScalarWhereWithAggregatesInput = {
    AND?: VerificationTokenScalarWhereWithAggregatesInput | VerificationTokenScalarWhereWithAggregatesInput[]
    OR?: VerificationTokenScalarWhereWithAggregatesInput[]
    NOT?: VerificationTokenScalarWhereWithAggregatesInput | VerificationTokenScalarWhereWithAggregatesInput[]
    identifier?: StringWithAggregatesFilter<"VerificationToken"> | string
    token?: StringWithAggregatesFilter<"VerificationToken"> | string
    expires?: DateTimeWithAggregatesFilter<"VerificationToken"> | Date | string
  }

  export type ServiceCategoryWhereInput = {
    AND?: ServiceCategoryWhereInput | ServiceCategoryWhereInput[]
    OR?: ServiceCategoryWhereInput[]
    NOT?: ServiceCategoryWhereInput | ServiceCategoryWhereInput[]
    id?: StringFilter<"ServiceCategory"> | string
    slug?: StringFilter<"ServiceCategory"> | string
    title?: StringFilter<"ServiceCategory"> | string
    shortDesc?: StringFilter<"ServiceCategory"> | string
    fullDesc?: StringFilter<"ServiceCategory"> | string
    order?: IntFilter<"ServiceCategory"> | number
    createdAt?: DateTimeFilter<"ServiceCategory"> | Date | string
    updatedAt?: DateTimeFilter<"ServiceCategory"> | Date | string
    services?: ServiceListRelationFilter
  }

  export type ServiceCategoryOrderByWithRelationInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    shortDesc?: SortOrder
    fullDesc?: SortOrder
    order?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    services?: ServiceOrderByRelationAggregateInput
  }

  export type ServiceCategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: ServiceCategoryWhereInput | ServiceCategoryWhereInput[]
    OR?: ServiceCategoryWhereInput[]
    NOT?: ServiceCategoryWhereInput | ServiceCategoryWhereInput[]
    title?: StringFilter<"ServiceCategory"> | string
    shortDesc?: StringFilter<"ServiceCategory"> | string
    fullDesc?: StringFilter<"ServiceCategory"> | string
    order?: IntFilter<"ServiceCategory"> | number
    createdAt?: DateTimeFilter<"ServiceCategory"> | Date | string
    updatedAt?: DateTimeFilter<"ServiceCategory"> | Date | string
    services?: ServiceListRelationFilter
  }, "id" | "slug">

  export type ServiceCategoryOrderByWithAggregationInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    shortDesc?: SortOrder
    fullDesc?: SortOrder
    order?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ServiceCategoryCountOrderByAggregateInput
    _avg?: ServiceCategoryAvgOrderByAggregateInput
    _max?: ServiceCategoryMaxOrderByAggregateInput
    _min?: ServiceCategoryMinOrderByAggregateInput
    _sum?: ServiceCategorySumOrderByAggregateInput
  }

  export type ServiceCategoryScalarWhereWithAggregatesInput = {
    AND?: ServiceCategoryScalarWhereWithAggregatesInput | ServiceCategoryScalarWhereWithAggregatesInput[]
    OR?: ServiceCategoryScalarWhereWithAggregatesInput[]
    NOT?: ServiceCategoryScalarWhereWithAggregatesInput | ServiceCategoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ServiceCategory"> | string
    slug?: StringWithAggregatesFilter<"ServiceCategory"> | string
    title?: StringWithAggregatesFilter<"ServiceCategory"> | string
    shortDesc?: StringWithAggregatesFilter<"ServiceCategory"> | string
    fullDesc?: StringWithAggregatesFilter<"ServiceCategory"> | string
    order?: IntWithAggregatesFilter<"ServiceCategory"> | number
    createdAt?: DateTimeWithAggregatesFilter<"ServiceCategory"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ServiceCategory"> | Date | string
  }

  export type ServiceWhereInput = {
    AND?: ServiceWhereInput | ServiceWhereInput[]
    OR?: ServiceWhereInput[]
    NOT?: ServiceWhereInput | ServiceWhereInput[]
    id?: StringFilter<"Service"> | string
    slug?: StringFilter<"Service"> | string
    title?: StringFilter<"Service"> | string
    description?: StringFilter<"Service"> | string
    fullContent?: StringNullableFilter<"Service"> | string | null
    features?: StringNullableListFilter<"Service">
    priceFrom?: IntFilter<"Service"> | number
    priceNote?: StringNullableFilter<"Service"> | string | null
    duration?: StringFilter<"Service"> | string
    isPopular?: BoolFilter<"Service"> | boolean
    categoryId?: StringFilter<"Service"> | string
    createdAt?: DateTimeFilter<"Service"> | Date | string
    updatedAt?: DateTimeFilter<"Service"> | Date | string
    category?: XOR<ServiceCategoryScalarRelationFilter, ServiceCategoryWhereInput>
  }

  export type ServiceOrderByWithRelationInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    description?: SortOrder
    fullContent?: SortOrderInput | SortOrder
    features?: SortOrder
    priceFrom?: SortOrder
    priceNote?: SortOrderInput | SortOrder
    duration?: SortOrder
    isPopular?: SortOrder
    categoryId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    category?: ServiceCategoryOrderByWithRelationInput
  }

  export type ServiceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: ServiceWhereInput | ServiceWhereInput[]
    OR?: ServiceWhereInput[]
    NOT?: ServiceWhereInput | ServiceWhereInput[]
    title?: StringFilter<"Service"> | string
    description?: StringFilter<"Service"> | string
    fullContent?: StringNullableFilter<"Service"> | string | null
    features?: StringNullableListFilter<"Service">
    priceFrom?: IntFilter<"Service"> | number
    priceNote?: StringNullableFilter<"Service"> | string | null
    duration?: StringFilter<"Service"> | string
    isPopular?: BoolFilter<"Service"> | boolean
    categoryId?: StringFilter<"Service"> | string
    createdAt?: DateTimeFilter<"Service"> | Date | string
    updatedAt?: DateTimeFilter<"Service"> | Date | string
    category?: XOR<ServiceCategoryScalarRelationFilter, ServiceCategoryWhereInput>
  }, "id" | "slug">

  export type ServiceOrderByWithAggregationInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    description?: SortOrder
    fullContent?: SortOrderInput | SortOrder
    features?: SortOrder
    priceFrom?: SortOrder
    priceNote?: SortOrderInput | SortOrder
    duration?: SortOrder
    isPopular?: SortOrder
    categoryId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ServiceCountOrderByAggregateInput
    _avg?: ServiceAvgOrderByAggregateInput
    _max?: ServiceMaxOrderByAggregateInput
    _min?: ServiceMinOrderByAggregateInput
    _sum?: ServiceSumOrderByAggregateInput
  }

  export type ServiceScalarWhereWithAggregatesInput = {
    AND?: ServiceScalarWhereWithAggregatesInput | ServiceScalarWhereWithAggregatesInput[]
    OR?: ServiceScalarWhereWithAggregatesInput[]
    NOT?: ServiceScalarWhereWithAggregatesInput | ServiceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Service"> | string
    slug?: StringWithAggregatesFilter<"Service"> | string
    title?: StringWithAggregatesFilter<"Service"> | string
    description?: StringWithAggregatesFilter<"Service"> | string
    fullContent?: StringNullableWithAggregatesFilter<"Service"> | string | null
    features?: StringNullableListFilter<"Service">
    priceFrom?: IntWithAggregatesFilter<"Service"> | number
    priceNote?: StringNullableWithAggregatesFilter<"Service"> | string | null
    duration?: StringWithAggregatesFilter<"Service"> | string
    isPopular?: BoolWithAggregatesFilter<"Service"> | boolean
    categoryId?: StringWithAggregatesFilter<"Service"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Service"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Service"> | Date | string
  }

  export type LeadWhereInput = {
    AND?: LeadWhereInput | LeadWhereInput[]
    OR?: LeadWhereInput[]
    NOT?: LeadWhereInput | LeadWhereInput[]
    id?: StringFilter<"Lead"> | string
    name?: StringFilter<"Lead"> | string
    contact?: StringFilter<"Lead"> | string
    serviceSlug?: StringNullableFilter<"Lead"> | string | null
    message?: StringNullableFilter<"Lead"> | string | null
    createdAt?: DateTimeFilter<"Lead"> | Date | string
  }

  export type LeadOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    contact?: SortOrder
    serviceSlug?: SortOrderInput | SortOrder
    message?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type LeadWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: LeadWhereInput | LeadWhereInput[]
    OR?: LeadWhereInput[]
    NOT?: LeadWhereInput | LeadWhereInput[]
    name?: StringFilter<"Lead"> | string
    contact?: StringFilter<"Lead"> | string
    serviceSlug?: StringNullableFilter<"Lead"> | string | null
    message?: StringNullableFilter<"Lead"> | string | null
    createdAt?: DateTimeFilter<"Lead"> | Date | string
  }, "id">

  export type LeadOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    contact?: SortOrder
    serviceSlug?: SortOrderInput | SortOrder
    message?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: LeadCountOrderByAggregateInput
    _max?: LeadMaxOrderByAggregateInput
    _min?: LeadMinOrderByAggregateInput
  }

  export type LeadScalarWhereWithAggregatesInput = {
    AND?: LeadScalarWhereWithAggregatesInput | LeadScalarWhereWithAggregatesInput[]
    OR?: LeadScalarWhereWithAggregatesInput[]
    NOT?: LeadScalarWhereWithAggregatesInput | LeadScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Lead"> | string
    name?: StringWithAggregatesFilter<"Lead"> | string
    contact?: StringWithAggregatesFilter<"Lead"> | string
    serviceSlug?: StringNullableWithAggregatesFilter<"Lead"> | string | null
    message?: StringNullableWithAggregatesFilter<"Lead"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Lead"> | Date | string
  }

  export type taxonomy_nodesWhereInput = {
    AND?: taxonomy_nodesWhereInput | taxonomy_nodesWhereInput[]
    OR?: taxonomy_nodesWhereInput[]
    NOT?: taxonomy_nodesWhereInput | taxonomy_nodesWhereInput[]
    uid?: StringFilter<"taxonomy_nodes"> | string
    primary_parent_uid?: StringNullableFilter<"taxonomy_nodes"> | string | null
    secondary_parent_uids?: JsonFilter<"taxonomy_nodes">
    tree_path?: StringFilter<"taxonomy_nodes"> | string
    level?: IntFilter<"taxonomy_nodes"> | number
    node_type?: StringFilter<"taxonomy_nodes"> | string
    version_added?: StringFilter<"taxonomy_nodes"> | string
    lifecycle_stage?: StringFilter<"taxonomy_nodes"> | string
    replaced_by_uid?: StringNullableFilter<"taxonomy_nodes"> | string | null
    review_date?: StringFilter<"taxonomy_nodes"> | string
    slug?: StringFilter<"taxonomy_nodes"> | string
    title?: StringFilter<"taxonomy_nodes"> | string
    semantic_summary?: StringFilter<"taxonomy_nodes"> | string
    synonyms?: JsonFilter<"taxonomy_nodes">
    negative_keywords?: JsonFilter<"taxonomy_nodes">
    artifact?: StringNullableFilter<"taxonomy_nodes"> | string | null
    kpi?: StringNullableFilter<"taxonomy_nodes"> | string | null
    pricing_model?: StringNullableFilter<"taxonomy_nodes"> | string | null
    tier?: StringNullableFilter<"taxonomy_nodes"> | string | null
    allowed_facets?: JsonFilter<"taxonomy_nodes">
    prerequisite_uids?: JsonFilter<"taxonomy_nodes">
    upsell_uids?: JsonFilter<"taxonomy_nodes">
    includes_uids?: JsonFilter<"taxonomy_nodes">
    price_from_kopecks?: IntNullableFilter<"taxonomy_nodes"> | number | null
    duration_days?: IntNullableFilter<"taxonomy_nodes"> | number | null
    is_featured?: BoolFilter<"taxonomy_nodes"> | boolean
    created_at?: DateTimeFilter<"taxonomy_nodes"> | Date | string
    updated_at?: DateTimeFilter<"taxonomy_nodes"> | Date | string
    sort_order?: IntFilter<"taxonomy_nodes"> | number
    deleted_at?: DateTimeNullableFilter<"taxonomy_nodes"> | Date | string | null
    seo_title?: StringNullableFilter<"taxonomy_nodes"> | string | null
    seo_description?: StringNullableFilter<"taxonomy_nodes"> | string | null
    og_image?: StringNullableFilter<"taxonomy_nodes"> | string | null
    no_index?: BoolFilter<"taxonomy_nodes"> | boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: XOR<Taxonomy_nodesNullableScalarRelationFilter, taxonomy_nodesWhereInput> | null
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: Taxonomy_nodesListRelationFilter
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: XOR<Taxonomy_nodesNullableScalarRelationFilter, taxonomy_nodesWhereInput> | null
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: Taxonomy_nodesListRelationFilter
  }

  export type taxonomy_nodesOrderByWithRelationInput = {
    uid?: SortOrder
    primary_parent_uid?: SortOrderInput | SortOrder
    secondary_parent_uids?: SortOrder
    tree_path?: SortOrder
    level?: SortOrder
    node_type?: SortOrder
    version_added?: SortOrder
    lifecycle_stage?: SortOrder
    replaced_by_uid?: SortOrderInput | SortOrder
    review_date?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semantic_summary?: SortOrder
    synonyms?: SortOrder
    negative_keywords?: SortOrder
    artifact?: SortOrderInput | SortOrder
    kpi?: SortOrderInput | SortOrder
    pricing_model?: SortOrderInput | SortOrder
    tier?: SortOrderInput | SortOrder
    allowed_facets?: SortOrder
    prerequisite_uids?: SortOrder
    upsell_uids?: SortOrder
    includes_uids?: SortOrder
    price_from_kopecks?: SortOrderInput | SortOrder
    duration_days?: SortOrderInput | SortOrder
    is_featured?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    sort_order?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    seo_title?: SortOrderInput | SortOrder
    seo_description?: SortOrderInput | SortOrder
    og_image?: SortOrderInput | SortOrder
    no_index?: SortOrder
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesOrderByWithRelationInput
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesOrderByRelationAggregateInput
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesOrderByWithRelationInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesOrderByRelationAggregateInput
  }

  export type taxonomy_nodesWhereUniqueInput = Prisma.AtLeast<{
    uid?: string
    slug?: string
    AND?: taxonomy_nodesWhereInput | taxonomy_nodesWhereInput[]
    OR?: taxonomy_nodesWhereInput[]
    NOT?: taxonomy_nodesWhereInput | taxonomy_nodesWhereInput[]
    primary_parent_uid?: StringNullableFilter<"taxonomy_nodes"> | string | null
    secondary_parent_uids?: JsonFilter<"taxonomy_nodes">
    tree_path?: StringFilter<"taxonomy_nodes"> | string
    level?: IntFilter<"taxonomy_nodes"> | number
    node_type?: StringFilter<"taxonomy_nodes"> | string
    version_added?: StringFilter<"taxonomy_nodes"> | string
    lifecycle_stage?: StringFilter<"taxonomy_nodes"> | string
    replaced_by_uid?: StringNullableFilter<"taxonomy_nodes"> | string | null
    review_date?: StringFilter<"taxonomy_nodes"> | string
    title?: StringFilter<"taxonomy_nodes"> | string
    semantic_summary?: StringFilter<"taxonomy_nodes"> | string
    synonyms?: JsonFilter<"taxonomy_nodes">
    negative_keywords?: JsonFilter<"taxonomy_nodes">
    artifact?: StringNullableFilter<"taxonomy_nodes"> | string | null
    kpi?: StringNullableFilter<"taxonomy_nodes"> | string | null
    pricing_model?: StringNullableFilter<"taxonomy_nodes"> | string | null
    tier?: StringNullableFilter<"taxonomy_nodes"> | string | null
    allowed_facets?: JsonFilter<"taxonomy_nodes">
    prerequisite_uids?: JsonFilter<"taxonomy_nodes">
    upsell_uids?: JsonFilter<"taxonomy_nodes">
    includes_uids?: JsonFilter<"taxonomy_nodes">
    price_from_kopecks?: IntNullableFilter<"taxonomy_nodes"> | number | null
    duration_days?: IntNullableFilter<"taxonomy_nodes"> | number | null
    is_featured?: BoolFilter<"taxonomy_nodes"> | boolean
    created_at?: DateTimeFilter<"taxonomy_nodes"> | Date | string
    updated_at?: DateTimeFilter<"taxonomy_nodes"> | Date | string
    sort_order?: IntFilter<"taxonomy_nodes"> | number
    deleted_at?: DateTimeNullableFilter<"taxonomy_nodes"> | Date | string | null
    seo_title?: StringNullableFilter<"taxonomy_nodes"> | string | null
    seo_description?: StringNullableFilter<"taxonomy_nodes"> | string | null
    og_image?: StringNullableFilter<"taxonomy_nodes"> | string | null
    no_index?: BoolFilter<"taxonomy_nodes"> | boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: XOR<Taxonomy_nodesNullableScalarRelationFilter, taxonomy_nodesWhereInput> | null
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: Taxonomy_nodesListRelationFilter
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: XOR<Taxonomy_nodesNullableScalarRelationFilter, taxonomy_nodesWhereInput> | null
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: Taxonomy_nodesListRelationFilter
  }, "uid" | "slug">

  export type taxonomy_nodesOrderByWithAggregationInput = {
    uid?: SortOrder
    primary_parent_uid?: SortOrderInput | SortOrder
    secondary_parent_uids?: SortOrder
    tree_path?: SortOrder
    level?: SortOrder
    node_type?: SortOrder
    version_added?: SortOrder
    lifecycle_stage?: SortOrder
    replaced_by_uid?: SortOrderInput | SortOrder
    review_date?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semantic_summary?: SortOrder
    synonyms?: SortOrder
    negative_keywords?: SortOrder
    artifact?: SortOrderInput | SortOrder
    kpi?: SortOrderInput | SortOrder
    pricing_model?: SortOrderInput | SortOrder
    tier?: SortOrderInput | SortOrder
    allowed_facets?: SortOrder
    prerequisite_uids?: SortOrder
    upsell_uids?: SortOrder
    includes_uids?: SortOrder
    price_from_kopecks?: SortOrderInput | SortOrder
    duration_days?: SortOrderInput | SortOrder
    is_featured?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    sort_order?: SortOrder
    deleted_at?: SortOrderInput | SortOrder
    seo_title?: SortOrderInput | SortOrder
    seo_description?: SortOrderInput | SortOrder
    og_image?: SortOrderInput | SortOrder
    no_index?: SortOrder
    _count?: taxonomy_nodesCountOrderByAggregateInput
    _avg?: taxonomy_nodesAvgOrderByAggregateInput
    _max?: taxonomy_nodesMaxOrderByAggregateInput
    _min?: taxonomy_nodesMinOrderByAggregateInput
    _sum?: taxonomy_nodesSumOrderByAggregateInput
  }

  export type taxonomy_nodesScalarWhereWithAggregatesInput = {
    AND?: taxonomy_nodesScalarWhereWithAggregatesInput | taxonomy_nodesScalarWhereWithAggregatesInput[]
    OR?: taxonomy_nodesScalarWhereWithAggregatesInput[]
    NOT?: taxonomy_nodesScalarWhereWithAggregatesInput | taxonomy_nodesScalarWhereWithAggregatesInput[]
    uid?: StringWithAggregatesFilter<"taxonomy_nodes"> | string
    primary_parent_uid?: StringNullableWithAggregatesFilter<"taxonomy_nodes"> | string | null
    secondary_parent_uids?: JsonWithAggregatesFilter<"taxonomy_nodes">
    tree_path?: StringWithAggregatesFilter<"taxonomy_nodes"> | string
    level?: IntWithAggregatesFilter<"taxonomy_nodes"> | number
    node_type?: StringWithAggregatesFilter<"taxonomy_nodes"> | string
    version_added?: StringWithAggregatesFilter<"taxonomy_nodes"> | string
    lifecycle_stage?: StringWithAggregatesFilter<"taxonomy_nodes"> | string
    replaced_by_uid?: StringNullableWithAggregatesFilter<"taxonomy_nodes"> | string | null
    review_date?: StringWithAggregatesFilter<"taxonomy_nodes"> | string
    slug?: StringWithAggregatesFilter<"taxonomy_nodes"> | string
    title?: StringWithAggregatesFilter<"taxonomy_nodes"> | string
    semantic_summary?: StringWithAggregatesFilter<"taxonomy_nodes"> | string
    synonyms?: JsonWithAggregatesFilter<"taxonomy_nodes">
    negative_keywords?: JsonWithAggregatesFilter<"taxonomy_nodes">
    artifact?: StringNullableWithAggregatesFilter<"taxonomy_nodes"> | string | null
    kpi?: StringNullableWithAggregatesFilter<"taxonomy_nodes"> | string | null
    pricing_model?: StringNullableWithAggregatesFilter<"taxonomy_nodes"> | string | null
    tier?: StringNullableWithAggregatesFilter<"taxonomy_nodes"> | string | null
    allowed_facets?: JsonWithAggregatesFilter<"taxonomy_nodes">
    prerequisite_uids?: JsonWithAggregatesFilter<"taxonomy_nodes">
    upsell_uids?: JsonWithAggregatesFilter<"taxonomy_nodes">
    includes_uids?: JsonWithAggregatesFilter<"taxonomy_nodes">
    price_from_kopecks?: IntNullableWithAggregatesFilter<"taxonomy_nodes"> | number | null
    duration_days?: IntNullableWithAggregatesFilter<"taxonomy_nodes"> | number | null
    is_featured?: BoolWithAggregatesFilter<"taxonomy_nodes"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"taxonomy_nodes"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"taxonomy_nodes"> | Date | string
    sort_order?: IntWithAggregatesFilter<"taxonomy_nodes"> | number
    deleted_at?: DateTimeNullableWithAggregatesFilter<"taxonomy_nodes"> | Date | string | null
    seo_title?: StringNullableWithAggregatesFilter<"taxonomy_nodes"> | string | null
    seo_description?: StringNullableWithAggregatesFilter<"taxonomy_nodes"> | string | null
    og_image?: StringNullableWithAggregatesFilter<"taxonomy_nodes"> | string | null
    no_index?: BoolWithAggregatesFilter<"taxonomy_nodes"> | boolean
  }

  export type ConsentLogWhereInput = {
    AND?: ConsentLogWhereInput | ConsentLogWhereInput[]
    OR?: ConsentLogWhereInput[]
    NOT?: ConsentLogWhereInput | ConsentLogWhereInput[]
    id?: StringFilter<"ConsentLog"> | string
    subject?: StringFilter<"ConsentLog"> | string
    purpose?: StringFilter<"ConsentLog"> | string
    documentVersion?: StringFilter<"ConsentLog"> | string
    createdAt?: DateTimeFilter<"ConsentLog"> | Date | string
  }

  export type ConsentLogOrderByWithRelationInput = {
    id?: SortOrder
    subject?: SortOrder
    purpose?: SortOrder
    documentVersion?: SortOrder
    createdAt?: SortOrder
  }

  export type ConsentLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ConsentLogWhereInput | ConsentLogWhereInput[]
    OR?: ConsentLogWhereInput[]
    NOT?: ConsentLogWhereInput | ConsentLogWhereInput[]
    subject?: StringFilter<"ConsentLog"> | string
    purpose?: StringFilter<"ConsentLog"> | string
    documentVersion?: StringFilter<"ConsentLog"> | string
    createdAt?: DateTimeFilter<"ConsentLog"> | Date | string
  }, "id">

  export type ConsentLogOrderByWithAggregationInput = {
    id?: SortOrder
    subject?: SortOrder
    purpose?: SortOrder
    documentVersion?: SortOrder
    createdAt?: SortOrder
    _count?: ConsentLogCountOrderByAggregateInput
    _max?: ConsentLogMaxOrderByAggregateInput
    _min?: ConsentLogMinOrderByAggregateInput
  }

  export type ConsentLogScalarWhereWithAggregatesInput = {
    AND?: ConsentLogScalarWhereWithAggregatesInput | ConsentLogScalarWhereWithAggregatesInput[]
    OR?: ConsentLogScalarWhereWithAggregatesInput[]
    NOT?: ConsentLogScalarWhereWithAggregatesInput | ConsentLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ConsentLog"> | string
    subject?: StringWithAggregatesFilter<"ConsentLog"> | string
    purpose?: StringWithAggregatesFilter<"ConsentLog"> | string
    documentVersion?: StringWithAggregatesFilter<"ConsentLog"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ConsentLog"> | Date | string
  }

  export type LeadOutboxWhereInput = {
    AND?: LeadOutboxWhereInput | LeadOutboxWhereInput[]
    OR?: LeadOutboxWhereInput[]
    NOT?: LeadOutboxWhereInput | LeadOutboxWhereInput[]
    id?: StringFilter<"LeadOutbox"> | string
    leadId?: StringFilter<"LeadOutbox"> | string
    status?: StringFilter<"LeadOutbox"> | string
    attempts?: IntFilter<"LeadOutbox"> | number
    availableAt?: DateTimeFilter<"LeadOutbox"> | Date | string
    processedAt?: DateTimeNullableFilter<"LeadOutbox"> | Date | string | null
    lastError?: StringNullableFilter<"LeadOutbox"> | string | null
    payloadJson?: JsonFilter<"LeadOutbox">
    createdAt?: DateTimeFilter<"LeadOutbox"> | Date | string
    updatedAt?: DateTimeFilter<"LeadOutbox"> | Date | string
  }

  export type LeadOutboxOrderByWithRelationInput = {
    id?: SortOrder
    leadId?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    availableAt?: SortOrder
    processedAt?: SortOrderInput | SortOrder
    lastError?: SortOrderInput | SortOrder
    payloadJson?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LeadOutboxWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: LeadOutboxWhereInput | LeadOutboxWhereInput[]
    OR?: LeadOutboxWhereInput[]
    NOT?: LeadOutboxWhereInput | LeadOutboxWhereInput[]
    leadId?: StringFilter<"LeadOutbox"> | string
    status?: StringFilter<"LeadOutbox"> | string
    attempts?: IntFilter<"LeadOutbox"> | number
    availableAt?: DateTimeFilter<"LeadOutbox"> | Date | string
    processedAt?: DateTimeNullableFilter<"LeadOutbox"> | Date | string | null
    lastError?: StringNullableFilter<"LeadOutbox"> | string | null
    payloadJson?: JsonFilter<"LeadOutbox">
    createdAt?: DateTimeFilter<"LeadOutbox"> | Date | string
    updatedAt?: DateTimeFilter<"LeadOutbox"> | Date | string
  }, "id">

  export type LeadOutboxOrderByWithAggregationInput = {
    id?: SortOrder
    leadId?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    availableAt?: SortOrder
    processedAt?: SortOrderInput | SortOrder
    lastError?: SortOrderInput | SortOrder
    payloadJson?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: LeadOutboxCountOrderByAggregateInput
    _avg?: LeadOutboxAvgOrderByAggregateInput
    _max?: LeadOutboxMaxOrderByAggregateInput
    _min?: LeadOutboxMinOrderByAggregateInput
    _sum?: LeadOutboxSumOrderByAggregateInput
  }

  export type LeadOutboxScalarWhereWithAggregatesInput = {
    AND?: LeadOutboxScalarWhereWithAggregatesInput | LeadOutboxScalarWhereWithAggregatesInput[]
    OR?: LeadOutboxScalarWhereWithAggregatesInput[]
    NOT?: LeadOutboxScalarWhereWithAggregatesInput | LeadOutboxScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LeadOutbox"> | string
    leadId?: StringWithAggregatesFilter<"LeadOutbox"> | string
    status?: StringWithAggregatesFilter<"LeadOutbox"> | string
    attempts?: IntWithAggregatesFilter<"LeadOutbox"> | number
    availableAt?: DateTimeWithAggregatesFilter<"LeadOutbox"> | Date | string
    processedAt?: DateTimeNullableWithAggregatesFilter<"LeadOutbox"> | Date | string | null
    lastError?: StringNullableWithAggregatesFilter<"LeadOutbox"> | string | null
    payloadJson?: JsonWithAggregatesFilter<"LeadOutbox">
    createdAt?: DateTimeWithAggregatesFilter<"LeadOutbox"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"LeadOutbox"> | Date | string
  }

  export type SatelliteProjectWhereInput = {
    AND?: SatelliteProjectWhereInput | SatelliteProjectWhereInput[]
    OR?: SatelliteProjectWhereInput[]
    NOT?: SatelliteProjectWhereInput | SatelliteProjectWhereInput[]
    id?: StringFilter<"SatelliteProject"> | string
    slug?: StringFilter<"SatelliteProject"> | string
    name?: StringFilter<"SatelliteProject"> | string
    domain?: StringNullableFilter<"SatelliteProject"> | string | null
    apiKeyHash?: StringFilter<"SatelliteProject"> | string
    webhookSecret?: StringFilter<"SatelliteProject"> | string
    isActive?: BoolFilter<"SatelliteProject"> | boolean
    preset?: StringFilter<"SatelliteProject"> | string
    healthStatus?: EnumHealthStatusFilter<"SatelliteProject"> | $Enums.HealthStatus
    lastHeartbeatAt?: DateTimeNullableFilter<"SatelliteProject"> | Date | string | null
    dbLatencyMs?: IntNullableFilter<"SatelliteProject"> | number | null
    currentReleaseSha?: StringNullableFilter<"SatelliteProject"> | string | null
    createdAt?: DateTimeFilter<"SatelliteProject"> | Date | string
    updatedAt?: DateTimeFilter<"SatelliteProject"> | Date | string
    events?: SatelliteEventLogListRelationFilter
  }

  export type SatelliteProjectOrderByWithRelationInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    domain?: SortOrderInput | SortOrder
    apiKeyHash?: SortOrder
    webhookSecret?: SortOrder
    isActive?: SortOrder
    preset?: SortOrder
    healthStatus?: SortOrder
    lastHeartbeatAt?: SortOrderInput | SortOrder
    dbLatencyMs?: SortOrderInput | SortOrder
    currentReleaseSha?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    events?: SatelliteEventLogOrderByRelationAggregateInput
  }

  export type SatelliteProjectWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    apiKeyHash?: string
    AND?: SatelliteProjectWhereInput | SatelliteProjectWhereInput[]
    OR?: SatelliteProjectWhereInput[]
    NOT?: SatelliteProjectWhereInput | SatelliteProjectWhereInput[]
    name?: StringFilter<"SatelliteProject"> | string
    domain?: StringNullableFilter<"SatelliteProject"> | string | null
    webhookSecret?: StringFilter<"SatelliteProject"> | string
    isActive?: BoolFilter<"SatelliteProject"> | boolean
    preset?: StringFilter<"SatelliteProject"> | string
    healthStatus?: EnumHealthStatusFilter<"SatelliteProject"> | $Enums.HealthStatus
    lastHeartbeatAt?: DateTimeNullableFilter<"SatelliteProject"> | Date | string | null
    dbLatencyMs?: IntNullableFilter<"SatelliteProject"> | number | null
    currentReleaseSha?: StringNullableFilter<"SatelliteProject"> | string | null
    createdAt?: DateTimeFilter<"SatelliteProject"> | Date | string
    updatedAt?: DateTimeFilter<"SatelliteProject"> | Date | string
    events?: SatelliteEventLogListRelationFilter
  }, "id" | "slug" | "apiKeyHash">

  export type SatelliteProjectOrderByWithAggregationInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    domain?: SortOrderInput | SortOrder
    apiKeyHash?: SortOrder
    webhookSecret?: SortOrder
    isActive?: SortOrder
    preset?: SortOrder
    healthStatus?: SortOrder
    lastHeartbeatAt?: SortOrderInput | SortOrder
    dbLatencyMs?: SortOrderInput | SortOrder
    currentReleaseSha?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SatelliteProjectCountOrderByAggregateInput
    _avg?: SatelliteProjectAvgOrderByAggregateInput
    _max?: SatelliteProjectMaxOrderByAggregateInput
    _min?: SatelliteProjectMinOrderByAggregateInput
    _sum?: SatelliteProjectSumOrderByAggregateInput
  }

  export type SatelliteProjectScalarWhereWithAggregatesInput = {
    AND?: SatelliteProjectScalarWhereWithAggregatesInput | SatelliteProjectScalarWhereWithAggregatesInput[]
    OR?: SatelliteProjectScalarWhereWithAggregatesInput[]
    NOT?: SatelliteProjectScalarWhereWithAggregatesInput | SatelliteProjectScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SatelliteProject"> | string
    slug?: StringWithAggregatesFilter<"SatelliteProject"> | string
    name?: StringWithAggregatesFilter<"SatelliteProject"> | string
    domain?: StringNullableWithAggregatesFilter<"SatelliteProject"> | string | null
    apiKeyHash?: StringWithAggregatesFilter<"SatelliteProject"> | string
    webhookSecret?: StringWithAggregatesFilter<"SatelliteProject"> | string
    isActive?: BoolWithAggregatesFilter<"SatelliteProject"> | boolean
    preset?: StringWithAggregatesFilter<"SatelliteProject"> | string
    healthStatus?: EnumHealthStatusWithAggregatesFilter<"SatelliteProject"> | $Enums.HealthStatus
    lastHeartbeatAt?: DateTimeNullableWithAggregatesFilter<"SatelliteProject"> | Date | string | null
    dbLatencyMs?: IntNullableWithAggregatesFilter<"SatelliteProject"> | number | null
    currentReleaseSha?: StringNullableWithAggregatesFilter<"SatelliteProject"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"SatelliteProject"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"SatelliteProject"> | Date | string
  }

  export type SatelliteEventLogWhereInput = {
    AND?: SatelliteEventLogWhereInput | SatelliteEventLogWhereInput[]
    OR?: SatelliteEventLogWhereInput[]
    NOT?: SatelliteEventLogWhereInput | SatelliteEventLogWhereInput[]
    id?: StringFilter<"SatelliteEventLog"> | string
    projectId?: StringFilter<"SatelliteEventLog"> | string
    eventType?: StringFilter<"SatelliteEventLog"> | string
    severity?: StringFilter<"SatelliteEventLog"> | string
    payloadJson?: JsonFilter<"SatelliteEventLog">
    nonce?: StringFilter<"SatelliteEventLog"> | string
    isResolved?: BoolFilter<"SatelliteEventLog"> | boolean
    createdAt?: DateTimeFilter<"SatelliteEventLog"> | Date | string
    project?: XOR<SatelliteProjectScalarRelationFilter, SatelliteProjectWhereInput>
  }

  export type SatelliteEventLogOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    eventType?: SortOrder
    severity?: SortOrder
    payloadJson?: SortOrder
    nonce?: SortOrder
    isResolved?: SortOrder
    createdAt?: SortOrder
    project?: SatelliteProjectOrderByWithRelationInput
  }

  export type SatelliteEventLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    projectId_nonce?: SatelliteEventLogProjectIdNonceCompoundUniqueInput
    AND?: SatelliteEventLogWhereInput | SatelliteEventLogWhereInput[]
    OR?: SatelliteEventLogWhereInput[]
    NOT?: SatelliteEventLogWhereInput | SatelliteEventLogWhereInput[]
    projectId?: StringFilter<"SatelliteEventLog"> | string
    eventType?: StringFilter<"SatelliteEventLog"> | string
    severity?: StringFilter<"SatelliteEventLog"> | string
    payloadJson?: JsonFilter<"SatelliteEventLog">
    nonce?: StringFilter<"SatelliteEventLog"> | string
    isResolved?: BoolFilter<"SatelliteEventLog"> | boolean
    createdAt?: DateTimeFilter<"SatelliteEventLog"> | Date | string
    project?: XOR<SatelliteProjectScalarRelationFilter, SatelliteProjectWhereInput>
  }, "id" | "projectId_nonce">

  export type SatelliteEventLogOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    eventType?: SortOrder
    severity?: SortOrder
    payloadJson?: SortOrder
    nonce?: SortOrder
    isResolved?: SortOrder
    createdAt?: SortOrder
    _count?: SatelliteEventLogCountOrderByAggregateInput
    _max?: SatelliteEventLogMaxOrderByAggregateInput
    _min?: SatelliteEventLogMinOrderByAggregateInput
  }

  export type SatelliteEventLogScalarWhereWithAggregatesInput = {
    AND?: SatelliteEventLogScalarWhereWithAggregatesInput | SatelliteEventLogScalarWhereWithAggregatesInput[]
    OR?: SatelliteEventLogScalarWhereWithAggregatesInput[]
    NOT?: SatelliteEventLogScalarWhereWithAggregatesInput | SatelliteEventLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SatelliteEventLog"> | string
    projectId?: StringWithAggregatesFilter<"SatelliteEventLog"> | string
    eventType?: StringWithAggregatesFilter<"SatelliteEventLog"> | string
    severity?: StringWithAggregatesFilter<"SatelliteEventLog"> | string
    payloadJson?: JsonWithAggregatesFilter<"SatelliteEventLog">
    nonce?: StringWithAggregatesFilter<"SatelliteEventLog"> | string
    isResolved?: BoolWithAggregatesFilter<"SatelliteEventLog"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"SatelliteEventLog"> | Date | string
  }

  export type PostCreateInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy: UserCreateNestedOneWithoutPostsInput
  }

  export type PostUncheckedCreateInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    createdById: string
  }

  export type PostUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: UserUpdateOneRequiredWithoutPostsNestedInput
  }

  export type PostUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type PostCreateManyInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
    createdById: string
  }

  export type PostUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdById?: StringFieldUpdateOperationsInput | string
  }

  export type AccountCreateInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
    user: UserCreateNestedOneWithoutAccountsInput
  }

  export type AccountUncheckedCreateInput = {
    id?: string
    userId: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type AccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
    user?: UserUpdateOneRequiredWithoutAccountsNestedInput
  }

  export type AccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AccountCreateManyInput = {
    id?: string
    userId: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type AccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SessionCreateInput = {
    id?: string
    sessionToken: string
    expires: Date | string
    user: UserCreateNestedOneWithoutSessionsInput
  }

  export type SessionUncheckedCreateInput = {
    id?: string
    sessionToken: string
    userId: string
    expires: Date | string
  }

  export type SessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSessionsNestedInput
  }

  export type SessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionCreateManyInput = {
    id?: string
    sessionToken: string
    userId: string
    expires: Date | string
  }

  export type SessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
    posts?: PostCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    posts?: PostUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    posts?: PostUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    posts?: PostUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VerificationTokenCreateInput = {
    identifier: string
    token: string
    expires: Date | string
  }

  export type VerificationTokenUncheckedCreateInput = {
    identifier: string
    token: string
    expires: Date | string
  }

  export type VerificationTokenUpdateInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationTokenUncheckedUpdateInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationTokenCreateManyInput = {
    identifier: string
    token: string
    expires: Date | string
  }

  export type VerificationTokenUpdateManyMutationInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VerificationTokenUncheckedUpdateManyInput = {
    identifier?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceCategoryCreateInput = {
    id?: string
    slug: string
    title: string
    shortDesc: string
    fullDesc: string
    order?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    services?: ServiceCreateNestedManyWithoutCategoryInput
  }

  export type ServiceCategoryUncheckedCreateInput = {
    id?: string
    slug: string
    title: string
    shortDesc: string
    fullDesc: string
    order?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    services?: ServiceUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type ServiceCategoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    shortDesc?: StringFieldUpdateOperationsInput | string
    fullDesc?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    services?: ServiceUpdateManyWithoutCategoryNestedInput
  }

  export type ServiceCategoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    shortDesc?: StringFieldUpdateOperationsInput | string
    fullDesc?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    services?: ServiceUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type ServiceCategoryCreateManyInput = {
    id?: string
    slug: string
    title: string
    shortDesc: string
    fullDesc: string
    order?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceCategoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    shortDesc?: StringFieldUpdateOperationsInput | string
    fullDesc?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceCategoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    shortDesc?: StringFieldUpdateOperationsInput | string
    fullDesc?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceCreateInput = {
    id?: string
    slug: string
    title: string
    description: string
    fullContent?: string | null
    features?: ServiceCreatefeaturesInput | string[]
    priceFrom: number
    priceNote?: string | null
    duration: string
    isPopular?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    category: ServiceCategoryCreateNestedOneWithoutServicesInput
  }

  export type ServiceUncheckedCreateInput = {
    id?: string
    slug: string
    title: string
    description: string
    fullContent?: string | null
    features?: ServiceCreatefeaturesInput | string[]
    priceFrom: number
    priceNote?: string | null
    duration: string
    isPopular?: boolean
    categoryId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    fullContent?: NullableStringFieldUpdateOperationsInput | string | null
    features?: ServiceUpdatefeaturesInput | string[]
    priceFrom?: IntFieldUpdateOperationsInput | number
    priceNote?: NullableStringFieldUpdateOperationsInput | string | null
    duration?: StringFieldUpdateOperationsInput | string
    isPopular?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: ServiceCategoryUpdateOneRequiredWithoutServicesNestedInput
  }

  export type ServiceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    fullContent?: NullableStringFieldUpdateOperationsInput | string | null
    features?: ServiceUpdatefeaturesInput | string[]
    priceFrom?: IntFieldUpdateOperationsInput | number
    priceNote?: NullableStringFieldUpdateOperationsInput | string | null
    duration?: StringFieldUpdateOperationsInput | string
    isPopular?: BoolFieldUpdateOperationsInput | boolean
    categoryId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceCreateManyInput = {
    id?: string
    slug: string
    title: string
    description: string
    fullContent?: string | null
    features?: ServiceCreatefeaturesInput | string[]
    priceFrom: number
    priceNote?: string | null
    duration: string
    isPopular?: boolean
    categoryId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    fullContent?: NullableStringFieldUpdateOperationsInput | string | null
    features?: ServiceUpdatefeaturesInput | string[]
    priceFrom?: IntFieldUpdateOperationsInput | number
    priceNote?: NullableStringFieldUpdateOperationsInput | string | null
    duration?: StringFieldUpdateOperationsInput | string
    isPopular?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    fullContent?: NullableStringFieldUpdateOperationsInput | string | null
    features?: ServiceUpdatefeaturesInput | string[]
    priceFrom?: IntFieldUpdateOperationsInput | number
    priceNote?: NullableStringFieldUpdateOperationsInput | string | null
    duration?: StringFieldUpdateOperationsInput | string
    isPopular?: BoolFieldUpdateOperationsInput | boolean
    categoryId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeadCreateInput = {
    id?: string
    name: string
    contact: string
    serviceSlug?: string | null
    message?: string | null
    createdAt?: Date | string
  }

  export type LeadUncheckedCreateInput = {
    id?: string
    name: string
    contact: string
    serviceSlug?: string | null
    message?: string | null
    createdAt?: Date | string
  }

  export type LeadUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    contact?: StringFieldUpdateOperationsInput | string
    serviceSlug?: NullableStringFieldUpdateOperationsInput | string | null
    message?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeadUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    contact?: StringFieldUpdateOperationsInput | string
    serviceSlug?: NullableStringFieldUpdateOperationsInput | string | null
    message?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeadCreateManyInput = {
    id?: string
    name: string
    contact: string
    serviceSlug?: string | null
    message?: string | null
    createdAt?: Date | string
  }

  export type LeadUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    contact?: StringFieldUpdateOperationsInput | string
    serviceSlug?: NullableStringFieldUpdateOperationsInput | string | null
    message?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeadUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    contact?: StringFieldUpdateOperationsInput | string
    serviceSlug?: NullableStringFieldUpdateOperationsInput | string | null
    message?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type taxonomy_nodesCreateInput = {
    uid: string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedOneWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedOneWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
  }

  export type taxonomy_nodesUncheckedCreateInput = {
    uid: string
    primary_parent_uid?: string | null
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    replaced_by_uid?: string | null
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
  }

  export type taxonomy_nodesUpdateInput = {
    uid?: StringFieldUpdateOperationsInput | string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUpdateOneWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUpdateOneWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput
  }

  export type taxonomy_nodesUncheckedUpdateInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primary_parent_uid?: NullableStringFieldUpdateOperationsInput | string | null
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    replaced_by_uid?: NullableStringFieldUpdateOperationsInput | string | null
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput
  }

  export type taxonomy_nodesCreateManyInput = {
    uid: string
    primary_parent_uid?: string | null
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    replaced_by_uid?: string | null
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
  }

  export type taxonomy_nodesUpdateManyMutationInput = {
    uid?: StringFieldUpdateOperationsInput | string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
  }

  export type taxonomy_nodesUncheckedUpdateManyInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primary_parent_uid?: NullableStringFieldUpdateOperationsInput | string | null
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    replaced_by_uid?: NullableStringFieldUpdateOperationsInput | string | null
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ConsentLogCreateInput = {
    id?: string
    subject: string
    purpose: string
    documentVersion: string
    createdAt?: Date | string
  }

  export type ConsentLogUncheckedCreateInput = {
    id?: string
    subject: string
    purpose: string
    documentVersion: string
    createdAt?: Date | string
  }

  export type ConsentLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    documentVersion?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConsentLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    documentVersion?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConsentLogCreateManyInput = {
    id?: string
    subject: string
    purpose: string
    documentVersion: string
    createdAt?: Date | string
  }

  export type ConsentLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    documentVersion?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ConsentLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    subject?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    documentVersion?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeadOutboxCreateInput = {
    id?: string
    leadId: string
    status?: string
    attempts?: number
    availableAt?: Date | string
    processedAt?: Date | string | null
    lastError?: string | null
    payloadJson: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LeadOutboxUncheckedCreateInput = {
    id?: string
    leadId: string
    status?: string
    attempts?: number
    availableAt?: Date | string
    processedAt?: Date | string | null
    lastError?: string | null
    payloadJson: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LeadOutboxUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    leadId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    availableAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeadOutboxUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    leadId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    availableAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeadOutboxCreateManyInput = {
    id?: string
    leadId: string
    status?: string
    attempts?: number
    availableAt?: Date | string
    processedAt?: Date | string | null
    lastError?: string | null
    payloadJson: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LeadOutboxUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    leadId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    availableAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LeadOutboxUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    leadId?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    availableAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SatelliteProjectCreateInput = {
    id?: string
    slug: string
    name: string
    domain?: string | null
    apiKeyHash: string
    webhookSecret: string
    isActive?: boolean
    preset?: string
    healthStatus?: $Enums.HealthStatus
    lastHeartbeatAt?: Date | string | null
    dbLatencyMs?: number | null
    currentReleaseSha?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    events?: SatelliteEventLogCreateNestedManyWithoutProjectInput
  }

  export type SatelliteProjectUncheckedCreateInput = {
    id?: string
    slug: string
    name: string
    domain?: string | null
    apiKeyHash: string
    webhookSecret: string
    isActive?: boolean
    preset?: string
    healthStatus?: $Enums.HealthStatus
    lastHeartbeatAt?: Date | string | null
    dbLatencyMs?: number | null
    currentReleaseSha?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    events?: SatelliteEventLogUncheckedCreateNestedManyWithoutProjectInput
  }

  export type SatelliteProjectUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    domain?: NullableStringFieldUpdateOperationsInput | string | null
    apiKeyHash?: StringFieldUpdateOperationsInput | string
    webhookSecret?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    preset?: StringFieldUpdateOperationsInput | string
    healthStatus?: EnumHealthStatusFieldUpdateOperationsInput | $Enums.HealthStatus
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dbLatencyMs?: NullableIntFieldUpdateOperationsInput | number | null
    currentReleaseSha?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    events?: SatelliteEventLogUpdateManyWithoutProjectNestedInput
  }

  export type SatelliteProjectUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    domain?: NullableStringFieldUpdateOperationsInput | string | null
    apiKeyHash?: StringFieldUpdateOperationsInput | string
    webhookSecret?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    preset?: StringFieldUpdateOperationsInput | string
    healthStatus?: EnumHealthStatusFieldUpdateOperationsInput | $Enums.HealthStatus
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dbLatencyMs?: NullableIntFieldUpdateOperationsInput | number | null
    currentReleaseSha?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    events?: SatelliteEventLogUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type SatelliteProjectCreateManyInput = {
    id?: string
    slug: string
    name: string
    domain?: string | null
    apiKeyHash: string
    webhookSecret: string
    isActive?: boolean
    preset?: string
    healthStatus?: $Enums.HealthStatus
    lastHeartbeatAt?: Date | string | null
    dbLatencyMs?: number | null
    currentReleaseSha?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SatelliteProjectUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    domain?: NullableStringFieldUpdateOperationsInput | string | null
    apiKeyHash?: StringFieldUpdateOperationsInput | string
    webhookSecret?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    preset?: StringFieldUpdateOperationsInput | string
    healthStatus?: EnumHealthStatusFieldUpdateOperationsInput | $Enums.HealthStatus
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dbLatencyMs?: NullableIntFieldUpdateOperationsInput | number | null
    currentReleaseSha?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SatelliteProjectUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    domain?: NullableStringFieldUpdateOperationsInput | string | null
    apiKeyHash?: StringFieldUpdateOperationsInput | string
    webhookSecret?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    preset?: StringFieldUpdateOperationsInput | string
    healthStatus?: EnumHealthStatusFieldUpdateOperationsInput | $Enums.HealthStatus
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dbLatencyMs?: NullableIntFieldUpdateOperationsInput | number | null
    currentReleaseSha?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SatelliteEventLogCreateInput = {
    id?: string
    eventType: string
    severity?: string
    payloadJson: JsonNullValueInput | InputJsonValue
    nonce: string
    isResolved?: boolean
    createdAt?: Date | string
    project: SatelliteProjectCreateNestedOneWithoutEventsInput
  }

  export type SatelliteEventLogUncheckedCreateInput = {
    id?: string
    projectId: string
    eventType: string
    severity?: string
    payloadJson: JsonNullValueInput | InputJsonValue
    nonce: string
    isResolved?: boolean
    createdAt?: Date | string
  }

  export type SatelliteEventLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    nonce?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: SatelliteProjectUpdateOneRequiredWithoutEventsNestedInput
  }

  export type SatelliteEventLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    nonce?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SatelliteEventLogCreateManyInput = {
    id?: string
    projectId: string
    eventType: string
    severity?: string
    payloadJson: JsonNullValueInput | InputJsonValue
    nonce: string
    isResolved?: boolean
    createdAt?: Date | string
  }

  export type SatelliteEventLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    nonce?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SatelliteEventLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    nonce?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type PostCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
  }

  export type PostAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PostMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
  }

  export type PostMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdById?: SortOrder
  }

  export type PostSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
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

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type AccountProviderProviderAccountIdCompoundUniqueInput = {
    provider: string
    providerAccountId: string
  }

  export type AccountCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrder
    access_token?: SortOrder
    expires_at?: SortOrder
    token_type?: SortOrder
    scope?: SortOrder
    id_token?: SortOrder
    session_state?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type AccountAvgOrderByAggregateInput = {
    expires_at?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type AccountMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrder
    access_token?: SortOrder
    expires_at?: SortOrder
    token_type?: SortOrder
    scope?: SortOrder
    id_token?: SortOrder
    session_state?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type AccountMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    provider?: SortOrder
    providerAccountId?: SortOrder
    refresh_token?: SortOrder
    access_token?: SortOrder
    expires_at?: SortOrder
    token_type?: SortOrder
    scope?: SortOrder
    id_token?: SortOrder
    session_state?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type AccountSumOrderByAggregateInput = {
    expires_at?: SortOrder
    refresh_token_expires_in?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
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

  export type SessionCountOrderByAggregateInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
  }

  export type SessionMaxOrderByAggregateInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
  }

  export type SessionMinOrderByAggregateInput = {
    id?: SortOrder
    sessionToken?: SortOrder
    userId?: SortOrder
    expires?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type AccountListRelationFilter = {
    every?: AccountWhereInput
    some?: AccountWhereInput
    none?: AccountWhereInput
  }

  export type SessionListRelationFilter = {
    every?: SessionWhereInput
    some?: SessionWhereInput
    none?: SessionWhereInput
  }

  export type PostListRelationFilter = {
    every?: PostWhereInput
    some?: PostWhereInput
    none?: PostWhereInput
  }

  export type AccountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PostOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    emailVerified?: SortOrder
    image?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type VerificationTokenIdentifierTokenCompoundUniqueInput = {
    identifier: string
    token: string
  }

  export type VerificationTokenCountOrderByAggregateInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type VerificationTokenMaxOrderByAggregateInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type VerificationTokenMinOrderByAggregateInput = {
    identifier?: SortOrder
    token?: SortOrder
    expires?: SortOrder
  }

  export type ServiceListRelationFilter = {
    every?: ServiceWhereInput
    some?: ServiceWhereInput
    none?: ServiceWhereInput
  }

  export type ServiceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ServiceCategoryCountOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    shortDesc?: SortOrder
    fullDesc?: SortOrder
    order?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceCategoryAvgOrderByAggregateInput = {
    order?: SortOrder
  }

  export type ServiceCategoryMaxOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    shortDesc?: SortOrder
    fullDesc?: SortOrder
    order?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceCategoryMinOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    shortDesc?: SortOrder
    fullDesc?: SortOrder
    order?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceCategorySumOrderByAggregateInput = {
    order?: SortOrder
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type ServiceCategoryScalarRelationFilter = {
    is?: ServiceCategoryWhereInput
    isNot?: ServiceCategoryWhereInput
  }

  export type ServiceCountOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    description?: SortOrder
    fullContent?: SortOrder
    features?: SortOrder
    priceFrom?: SortOrder
    priceNote?: SortOrder
    duration?: SortOrder
    isPopular?: SortOrder
    categoryId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceAvgOrderByAggregateInput = {
    priceFrom?: SortOrder
  }

  export type ServiceMaxOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    description?: SortOrder
    fullContent?: SortOrder
    priceFrom?: SortOrder
    priceNote?: SortOrder
    duration?: SortOrder
    isPopular?: SortOrder
    categoryId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceMinOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    description?: SortOrder
    fullContent?: SortOrder
    priceFrom?: SortOrder
    priceNote?: SortOrder
    duration?: SortOrder
    isPopular?: SortOrder
    categoryId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ServiceSumOrderByAggregateInput = {
    priceFrom?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type LeadCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    contact?: SortOrder
    serviceSlug?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
  }

  export type LeadMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    contact?: SortOrder
    serviceSlug?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
  }

  export type LeadMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    contact?: SortOrder
    serviceSlug?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type Taxonomy_nodesNullableScalarRelationFilter = {
    is?: taxonomy_nodesWhereInput | null
    isNot?: taxonomy_nodesWhereInput | null
  }

  export type Taxonomy_nodesListRelationFilter = {
    every?: taxonomy_nodesWhereInput
    some?: taxonomy_nodesWhereInput
    none?: taxonomy_nodesWhereInput
  }

  export type taxonomy_nodesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type taxonomy_nodesCountOrderByAggregateInput = {
    uid?: SortOrder
    primary_parent_uid?: SortOrder
    secondary_parent_uids?: SortOrder
    tree_path?: SortOrder
    level?: SortOrder
    node_type?: SortOrder
    version_added?: SortOrder
    lifecycle_stage?: SortOrder
    replaced_by_uid?: SortOrder
    review_date?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semantic_summary?: SortOrder
    synonyms?: SortOrder
    negative_keywords?: SortOrder
    artifact?: SortOrder
    kpi?: SortOrder
    pricing_model?: SortOrder
    tier?: SortOrder
    allowed_facets?: SortOrder
    prerequisite_uids?: SortOrder
    upsell_uids?: SortOrder
    includes_uids?: SortOrder
    price_from_kopecks?: SortOrder
    duration_days?: SortOrder
    is_featured?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    sort_order?: SortOrder
    deleted_at?: SortOrder
    seo_title?: SortOrder
    seo_description?: SortOrder
    og_image?: SortOrder
    no_index?: SortOrder
  }

  export type taxonomy_nodesAvgOrderByAggregateInput = {
    level?: SortOrder
    price_from_kopecks?: SortOrder
    duration_days?: SortOrder
    sort_order?: SortOrder
  }

  export type taxonomy_nodesMaxOrderByAggregateInput = {
    uid?: SortOrder
    primary_parent_uid?: SortOrder
    tree_path?: SortOrder
    level?: SortOrder
    node_type?: SortOrder
    version_added?: SortOrder
    lifecycle_stage?: SortOrder
    replaced_by_uid?: SortOrder
    review_date?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semantic_summary?: SortOrder
    artifact?: SortOrder
    kpi?: SortOrder
    pricing_model?: SortOrder
    tier?: SortOrder
    price_from_kopecks?: SortOrder
    duration_days?: SortOrder
    is_featured?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    sort_order?: SortOrder
    deleted_at?: SortOrder
    seo_title?: SortOrder
    seo_description?: SortOrder
    og_image?: SortOrder
    no_index?: SortOrder
  }

  export type taxonomy_nodesMinOrderByAggregateInput = {
    uid?: SortOrder
    primary_parent_uid?: SortOrder
    tree_path?: SortOrder
    level?: SortOrder
    node_type?: SortOrder
    version_added?: SortOrder
    lifecycle_stage?: SortOrder
    replaced_by_uid?: SortOrder
    review_date?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semantic_summary?: SortOrder
    artifact?: SortOrder
    kpi?: SortOrder
    pricing_model?: SortOrder
    tier?: SortOrder
    price_from_kopecks?: SortOrder
    duration_days?: SortOrder
    is_featured?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    sort_order?: SortOrder
    deleted_at?: SortOrder
    seo_title?: SortOrder
    seo_description?: SortOrder
    og_image?: SortOrder
    no_index?: SortOrder
  }

  export type taxonomy_nodesSumOrderByAggregateInput = {
    level?: SortOrder
    price_from_kopecks?: SortOrder
    duration_days?: SortOrder
    sort_order?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type ConsentLogCountOrderByAggregateInput = {
    id?: SortOrder
    subject?: SortOrder
    purpose?: SortOrder
    documentVersion?: SortOrder
    createdAt?: SortOrder
  }

  export type ConsentLogMaxOrderByAggregateInput = {
    id?: SortOrder
    subject?: SortOrder
    purpose?: SortOrder
    documentVersion?: SortOrder
    createdAt?: SortOrder
  }

  export type ConsentLogMinOrderByAggregateInput = {
    id?: SortOrder
    subject?: SortOrder
    purpose?: SortOrder
    documentVersion?: SortOrder
    createdAt?: SortOrder
  }

  export type LeadOutboxCountOrderByAggregateInput = {
    id?: SortOrder
    leadId?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    availableAt?: SortOrder
    processedAt?: SortOrder
    lastError?: SortOrder
    payloadJson?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LeadOutboxAvgOrderByAggregateInput = {
    attempts?: SortOrder
  }

  export type LeadOutboxMaxOrderByAggregateInput = {
    id?: SortOrder
    leadId?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    availableAt?: SortOrder
    processedAt?: SortOrder
    lastError?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LeadOutboxMinOrderByAggregateInput = {
    id?: SortOrder
    leadId?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    availableAt?: SortOrder
    processedAt?: SortOrder
    lastError?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LeadOutboxSumOrderByAggregateInput = {
    attempts?: SortOrder
  }

  export type EnumHealthStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.HealthStatus | EnumHealthStatusFieldRefInput<$PrismaModel>
    in?: $Enums.HealthStatus[] | ListEnumHealthStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.HealthStatus[] | ListEnumHealthStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumHealthStatusFilter<$PrismaModel> | $Enums.HealthStatus
  }

  export type SatelliteEventLogListRelationFilter = {
    every?: SatelliteEventLogWhereInput
    some?: SatelliteEventLogWhereInput
    none?: SatelliteEventLogWhereInput
  }

  export type SatelliteEventLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SatelliteProjectCountOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    domain?: SortOrder
    apiKeyHash?: SortOrder
    webhookSecret?: SortOrder
    isActive?: SortOrder
    preset?: SortOrder
    healthStatus?: SortOrder
    lastHeartbeatAt?: SortOrder
    dbLatencyMs?: SortOrder
    currentReleaseSha?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SatelliteProjectAvgOrderByAggregateInput = {
    dbLatencyMs?: SortOrder
  }

  export type SatelliteProjectMaxOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    domain?: SortOrder
    apiKeyHash?: SortOrder
    webhookSecret?: SortOrder
    isActive?: SortOrder
    preset?: SortOrder
    healthStatus?: SortOrder
    lastHeartbeatAt?: SortOrder
    dbLatencyMs?: SortOrder
    currentReleaseSha?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SatelliteProjectMinOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    name?: SortOrder
    domain?: SortOrder
    apiKeyHash?: SortOrder
    webhookSecret?: SortOrder
    isActive?: SortOrder
    preset?: SortOrder
    healthStatus?: SortOrder
    lastHeartbeatAt?: SortOrder
    dbLatencyMs?: SortOrder
    currentReleaseSha?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SatelliteProjectSumOrderByAggregateInput = {
    dbLatencyMs?: SortOrder
  }

  export type EnumHealthStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.HealthStatus | EnumHealthStatusFieldRefInput<$PrismaModel>
    in?: $Enums.HealthStatus[] | ListEnumHealthStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.HealthStatus[] | ListEnumHealthStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumHealthStatusWithAggregatesFilter<$PrismaModel> | $Enums.HealthStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumHealthStatusFilter<$PrismaModel>
    _max?: NestedEnumHealthStatusFilter<$PrismaModel>
  }

  export type SatelliteProjectScalarRelationFilter = {
    is?: SatelliteProjectWhereInput
    isNot?: SatelliteProjectWhereInput
  }

  export type SatelliteEventLogProjectIdNonceCompoundUniqueInput = {
    projectId: string
    nonce: string
  }

  export type SatelliteEventLogCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    eventType?: SortOrder
    severity?: SortOrder
    payloadJson?: SortOrder
    nonce?: SortOrder
    isResolved?: SortOrder
    createdAt?: SortOrder
  }

  export type SatelliteEventLogMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    eventType?: SortOrder
    severity?: SortOrder
    nonce?: SortOrder
    isResolved?: SortOrder
    createdAt?: SortOrder
  }

  export type SatelliteEventLogMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    eventType?: SortOrder
    severity?: SortOrder
    nonce?: SortOrder
    isResolved?: SortOrder
    createdAt?: SortOrder
  }

  export type UserCreateNestedOneWithoutPostsInput = {
    create?: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPostsInput
    connect?: UserWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type UserUpdateOneRequiredWithoutPostsNestedInput = {
    create?: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPostsInput
    upsert?: UserUpsertWithoutPostsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPostsInput, UserUpdateWithoutPostsInput>, UserUncheckedUpdateWithoutPostsInput>
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserCreateNestedOneWithoutAccountsInput = {
    create?: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAccountsInput
    connect?: UserWhereUniqueInput
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UserUpdateOneRequiredWithoutAccountsNestedInput = {
    create?: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAccountsInput
    upsert?: UserUpsertWithoutAccountsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAccountsInput, UserUpdateWithoutAccountsInput>, UserUncheckedUpdateWithoutAccountsInput>
  }

  export type UserCreateNestedOneWithoutSessionsInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    upsert?: UserUpsertWithoutSessionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSessionsInput, UserUpdateWithoutSessionsInput>, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type AccountCreateNestedManyWithoutUserInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
  }

  export type SessionCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type PostCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput> | PostCreateWithoutCreatedByInput[] | PostUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCreatedByInput | PostCreateOrConnectWithoutCreatedByInput[]
    createMany?: PostCreateManyCreatedByInputEnvelope
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
  }

  export type AccountUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
  }

  export type SessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type PostUncheckedCreateNestedManyWithoutCreatedByInput = {
    create?: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput> | PostCreateWithoutCreatedByInput[] | PostUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCreatedByInput | PostCreateOrConnectWithoutCreatedByInput[]
    createMany?: PostCreateManyCreatedByInputEnvelope
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type AccountUpdateManyWithoutUserNestedInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    upsert?: AccountUpsertWithWhereUniqueWithoutUserInput | AccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    set?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    disconnect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    delete?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    update?: AccountUpdateWithWhereUniqueWithoutUserInput | AccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AccountUpdateManyWithWhereWithoutUserInput | AccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AccountScalarWhereInput | AccountScalarWhereInput[]
  }

  export type SessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type PostUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput> | PostCreateWithoutCreatedByInput[] | PostUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCreatedByInput | PostCreateOrConnectWithoutCreatedByInput[]
    upsert?: PostUpsertWithWhereUniqueWithoutCreatedByInput | PostUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: PostCreateManyCreatedByInputEnvelope
    set?: PostWhereUniqueInput | PostWhereUniqueInput[]
    disconnect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    delete?: PostWhereUniqueInput | PostWhereUniqueInput[]
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    update?: PostUpdateWithWhereUniqueWithoutCreatedByInput | PostUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: PostUpdateManyWithWhereWithoutCreatedByInput | PostUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: PostScalarWhereInput | PostScalarWhereInput[]
  }

  export type AccountUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput> | AccountCreateWithoutUserInput[] | AccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AccountCreateOrConnectWithoutUserInput | AccountCreateOrConnectWithoutUserInput[]
    upsert?: AccountUpsertWithWhereUniqueWithoutUserInput | AccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AccountCreateManyUserInputEnvelope
    set?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    disconnect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    delete?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    connect?: AccountWhereUniqueInput | AccountWhereUniqueInput[]
    update?: AccountUpdateWithWhereUniqueWithoutUserInput | AccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AccountUpdateManyWithWhereWithoutUserInput | AccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AccountScalarWhereInput | AccountScalarWhereInput[]
  }

  export type SessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type PostUncheckedUpdateManyWithoutCreatedByNestedInput = {
    create?: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput> | PostCreateWithoutCreatedByInput[] | PostUncheckedCreateWithoutCreatedByInput[]
    connectOrCreate?: PostCreateOrConnectWithoutCreatedByInput | PostCreateOrConnectWithoutCreatedByInput[]
    upsert?: PostUpsertWithWhereUniqueWithoutCreatedByInput | PostUpsertWithWhereUniqueWithoutCreatedByInput[]
    createMany?: PostCreateManyCreatedByInputEnvelope
    set?: PostWhereUniqueInput | PostWhereUniqueInput[]
    disconnect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    delete?: PostWhereUniqueInput | PostWhereUniqueInput[]
    connect?: PostWhereUniqueInput | PostWhereUniqueInput[]
    update?: PostUpdateWithWhereUniqueWithoutCreatedByInput | PostUpdateWithWhereUniqueWithoutCreatedByInput[]
    updateMany?: PostUpdateManyWithWhereWithoutCreatedByInput | PostUpdateManyWithWhereWithoutCreatedByInput[]
    deleteMany?: PostScalarWhereInput | PostScalarWhereInput[]
  }

  export type ServiceCreateNestedManyWithoutCategoryInput = {
    create?: XOR<ServiceCreateWithoutCategoryInput, ServiceUncheckedCreateWithoutCategoryInput> | ServiceCreateWithoutCategoryInput[] | ServiceUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: ServiceCreateOrConnectWithoutCategoryInput | ServiceCreateOrConnectWithoutCategoryInput[]
    createMany?: ServiceCreateManyCategoryInputEnvelope
    connect?: ServiceWhereUniqueInput | ServiceWhereUniqueInput[]
  }

  export type ServiceUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: XOR<ServiceCreateWithoutCategoryInput, ServiceUncheckedCreateWithoutCategoryInput> | ServiceCreateWithoutCategoryInput[] | ServiceUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: ServiceCreateOrConnectWithoutCategoryInput | ServiceCreateOrConnectWithoutCategoryInput[]
    createMany?: ServiceCreateManyCategoryInputEnvelope
    connect?: ServiceWhereUniqueInput | ServiceWhereUniqueInput[]
  }

  export type ServiceUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<ServiceCreateWithoutCategoryInput, ServiceUncheckedCreateWithoutCategoryInput> | ServiceCreateWithoutCategoryInput[] | ServiceUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: ServiceCreateOrConnectWithoutCategoryInput | ServiceCreateOrConnectWithoutCategoryInput[]
    upsert?: ServiceUpsertWithWhereUniqueWithoutCategoryInput | ServiceUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: ServiceCreateManyCategoryInputEnvelope
    set?: ServiceWhereUniqueInput | ServiceWhereUniqueInput[]
    disconnect?: ServiceWhereUniqueInput | ServiceWhereUniqueInput[]
    delete?: ServiceWhereUniqueInput | ServiceWhereUniqueInput[]
    connect?: ServiceWhereUniqueInput | ServiceWhereUniqueInput[]
    update?: ServiceUpdateWithWhereUniqueWithoutCategoryInput | ServiceUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: ServiceUpdateManyWithWhereWithoutCategoryInput | ServiceUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: ServiceScalarWhereInput | ServiceScalarWhereInput[]
  }

  export type ServiceUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<ServiceCreateWithoutCategoryInput, ServiceUncheckedCreateWithoutCategoryInput> | ServiceCreateWithoutCategoryInput[] | ServiceUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: ServiceCreateOrConnectWithoutCategoryInput | ServiceCreateOrConnectWithoutCategoryInput[]
    upsert?: ServiceUpsertWithWhereUniqueWithoutCategoryInput | ServiceUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: ServiceCreateManyCategoryInputEnvelope
    set?: ServiceWhereUniqueInput | ServiceWhereUniqueInput[]
    disconnect?: ServiceWhereUniqueInput | ServiceWhereUniqueInput[]
    delete?: ServiceWhereUniqueInput | ServiceWhereUniqueInput[]
    connect?: ServiceWhereUniqueInput | ServiceWhereUniqueInput[]
    update?: ServiceUpdateWithWhereUniqueWithoutCategoryInput | ServiceUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: ServiceUpdateManyWithWhereWithoutCategoryInput | ServiceUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: ServiceScalarWhereInput | ServiceScalarWhereInput[]
  }

  export type ServiceCreatefeaturesInput = {
    set: string[]
  }

  export type ServiceCategoryCreateNestedOneWithoutServicesInput = {
    create?: XOR<ServiceCategoryCreateWithoutServicesInput, ServiceCategoryUncheckedCreateWithoutServicesInput>
    connectOrCreate?: ServiceCategoryCreateOrConnectWithoutServicesInput
    connect?: ServiceCategoryWhereUniqueInput
  }

  export type ServiceUpdatefeaturesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type ServiceCategoryUpdateOneRequiredWithoutServicesNestedInput = {
    create?: XOR<ServiceCategoryCreateWithoutServicesInput, ServiceCategoryUncheckedCreateWithoutServicesInput>
    connectOrCreate?: ServiceCategoryCreateOrConnectWithoutServicesInput
    upsert?: ServiceCategoryUpsertWithoutServicesInput
    connect?: ServiceCategoryWhereUniqueInput
    update?: XOR<XOR<ServiceCategoryUpdateToOneWithWhereWithoutServicesInput, ServiceCategoryUpdateWithoutServicesInput>, ServiceCategoryUncheckedUpdateWithoutServicesInput>
  }

  export type taxonomy_nodesCreateNestedOneWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    create?: XOR<taxonomy_nodesCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>
    connectOrCreate?: taxonomy_nodesCreateOrConnectWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    connect?: taxonomy_nodesWhereUniqueInput
  }

  export type taxonomy_nodesCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    create?: XOR<taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput> | taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[] | taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    connectOrCreate?: taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput | taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    createMany?: taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInputEnvelope
    connect?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
  }

  export type taxonomy_nodesCreateNestedOneWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    create?: XOR<taxonomy_nodesCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>
    connectOrCreate?: taxonomy_nodesCreateOrConnectWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
    connect?: taxonomy_nodesWhereUniqueInput
  }

  export type taxonomy_nodesCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    create?: XOR<taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput> | taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[] | taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    connectOrCreate?: taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput | taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    createMany?: taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInputEnvelope
    connect?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
  }

  export type taxonomy_nodesUncheckedCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    create?: XOR<taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput> | taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[] | taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    connectOrCreate?: taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput | taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    createMany?: taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInputEnvelope
    connect?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
  }

  export type taxonomy_nodesUncheckedCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    create?: XOR<taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput> | taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[] | taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    connectOrCreate?: taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput | taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    createMany?: taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInputEnvelope
    connect?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
  }

  export type taxonomy_nodesUpdateOneWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput = {
    create?: XOR<taxonomy_nodesCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>
    connectOrCreate?: taxonomy_nodesCreateOrConnectWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    upsert?: taxonomy_nodesUpsertWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    disconnect?: taxonomy_nodesWhereInput | boolean
    delete?: taxonomy_nodesWhereInput | boolean
    connect?: taxonomy_nodesWhereUniqueInput
    update?: XOR<XOR<taxonomy_nodesUpdateToOneWithWhereWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>, taxonomy_nodesUncheckedUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput = {
    create?: XOR<taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput> | taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[] | taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    connectOrCreate?: taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput | taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    upsert?: taxonomy_nodesUpsertWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput | taxonomy_nodesUpsertWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    createMany?: taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInputEnvelope
    set?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    disconnect?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    delete?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    connect?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    update?: taxonomy_nodesUpdateWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput | taxonomy_nodesUpdateWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    updateMany?: taxonomy_nodesUpdateManyWithWhereWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput | taxonomy_nodesUpdateManyWithWhereWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    deleteMany?: taxonomy_nodesScalarWhereInput | taxonomy_nodesScalarWhereInput[]
  }

  export type taxonomy_nodesUpdateOneWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput = {
    create?: XOR<taxonomy_nodesCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>
    connectOrCreate?: taxonomy_nodesCreateOrConnectWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
    upsert?: taxonomy_nodesUpsertWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
    disconnect?: taxonomy_nodesWhereInput | boolean
    delete?: taxonomy_nodesWhereInput | boolean
    connect?: taxonomy_nodesWhereUniqueInput
    update?: XOR<XOR<taxonomy_nodesUpdateToOneWithWhereWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>, taxonomy_nodesUncheckedUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput = {
    create?: XOR<taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput> | taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[] | taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    connectOrCreate?: taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput | taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    upsert?: taxonomy_nodesUpsertWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput | taxonomy_nodesUpsertWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    createMany?: taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInputEnvelope
    set?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    disconnect?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    delete?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    connect?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    update?: taxonomy_nodesUpdateWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput | taxonomy_nodesUpdateWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    updateMany?: taxonomy_nodesUpdateManyWithWhereWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput | taxonomy_nodesUpdateManyWithWhereWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    deleteMany?: taxonomy_nodesScalarWhereInput | taxonomy_nodesScalarWhereInput[]
  }

  export type taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput = {
    create?: XOR<taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput> | taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[] | taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    connectOrCreate?: taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput | taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    upsert?: taxonomy_nodesUpsertWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput | taxonomy_nodesUpsertWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    createMany?: taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInputEnvelope
    set?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    disconnect?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    delete?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    connect?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    update?: taxonomy_nodesUpdateWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput | taxonomy_nodesUpdateWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    updateMany?: taxonomy_nodesUpdateManyWithWhereWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput | taxonomy_nodesUpdateManyWithWhereWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    deleteMany?: taxonomy_nodesScalarWhereInput | taxonomy_nodesScalarWhereInput[]
  }

  export type taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput = {
    create?: XOR<taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput> | taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[] | taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    connectOrCreate?: taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput | taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    upsert?: taxonomy_nodesUpsertWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput | taxonomy_nodesUpsertWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    createMany?: taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInputEnvelope
    set?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    disconnect?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    delete?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    connect?: taxonomy_nodesWhereUniqueInput | taxonomy_nodesWhereUniqueInput[]
    update?: taxonomy_nodesUpdateWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput | taxonomy_nodesUpdateWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    updateMany?: taxonomy_nodesUpdateManyWithWhereWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput | taxonomy_nodesUpdateManyWithWhereWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    deleteMany?: taxonomy_nodesScalarWhereInput | taxonomy_nodesScalarWhereInput[]
  }

  export type SatelliteEventLogCreateNestedManyWithoutProjectInput = {
    create?: XOR<SatelliteEventLogCreateWithoutProjectInput, SatelliteEventLogUncheckedCreateWithoutProjectInput> | SatelliteEventLogCreateWithoutProjectInput[] | SatelliteEventLogUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: SatelliteEventLogCreateOrConnectWithoutProjectInput | SatelliteEventLogCreateOrConnectWithoutProjectInput[]
    createMany?: SatelliteEventLogCreateManyProjectInputEnvelope
    connect?: SatelliteEventLogWhereUniqueInput | SatelliteEventLogWhereUniqueInput[]
  }

  export type SatelliteEventLogUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<SatelliteEventLogCreateWithoutProjectInput, SatelliteEventLogUncheckedCreateWithoutProjectInput> | SatelliteEventLogCreateWithoutProjectInput[] | SatelliteEventLogUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: SatelliteEventLogCreateOrConnectWithoutProjectInput | SatelliteEventLogCreateOrConnectWithoutProjectInput[]
    createMany?: SatelliteEventLogCreateManyProjectInputEnvelope
    connect?: SatelliteEventLogWhereUniqueInput | SatelliteEventLogWhereUniqueInput[]
  }

  export type EnumHealthStatusFieldUpdateOperationsInput = {
    set?: $Enums.HealthStatus
  }

  export type SatelliteEventLogUpdateManyWithoutProjectNestedInput = {
    create?: XOR<SatelliteEventLogCreateWithoutProjectInput, SatelliteEventLogUncheckedCreateWithoutProjectInput> | SatelliteEventLogCreateWithoutProjectInput[] | SatelliteEventLogUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: SatelliteEventLogCreateOrConnectWithoutProjectInput | SatelliteEventLogCreateOrConnectWithoutProjectInput[]
    upsert?: SatelliteEventLogUpsertWithWhereUniqueWithoutProjectInput | SatelliteEventLogUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: SatelliteEventLogCreateManyProjectInputEnvelope
    set?: SatelliteEventLogWhereUniqueInput | SatelliteEventLogWhereUniqueInput[]
    disconnect?: SatelliteEventLogWhereUniqueInput | SatelliteEventLogWhereUniqueInput[]
    delete?: SatelliteEventLogWhereUniqueInput | SatelliteEventLogWhereUniqueInput[]
    connect?: SatelliteEventLogWhereUniqueInput | SatelliteEventLogWhereUniqueInput[]
    update?: SatelliteEventLogUpdateWithWhereUniqueWithoutProjectInput | SatelliteEventLogUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: SatelliteEventLogUpdateManyWithWhereWithoutProjectInput | SatelliteEventLogUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: SatelliteEventLogScalarWhereInput | SatelliteEventLogScalarWhereInput[]
  }

  export type SatelliteEventLogUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<SatelliteEventLogCreateWithoutProjectInput, SatelliteEventLogUncheckedCreateWithoutProjectInput> | SatelliteEventLogCreateWithoutProjectInput[] | SatelliteEventLogUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: SatelliteEventLogCreateOrConnectWithoutProjectInput | SatelliteEventLogCreateOrConnectWithoutProjectInput[]
    upsert?: SatelliteEventLogUpsertWithWhereUniqueWithoutProjectInput | SatelliteEventLogUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: SatelliteEventLogCreateManyProjectInputEnvelope
    set?: SatelliteEventLogWhereUniqueInput | SatelliteEventLogWhereUniqueInput[]
    disconnect?: SatelliteEventLogWhereUniqueInput | SatelliteEventLogWhereUniqueInput[]
    delete?: SatelliteEventLogWhereUniqueInput | SatelliteEventLogWhereUniqueInput[]
    connect?: SatelliteEventLogWhereUniqueInput | SatelliteEventLogWhereUniqueInput[]
    update?: SatelliteEventLogUpdateWithWhereUniqueWithoutProjectInput | SatelliteEventLogUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: SatelliteEventLogUpdateManyWithWhereWithoutProjectInput | SatelliteEventLogUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: SatelliteEventLogScalarWhereInput | SatelliteEventLogScalarWhereInput[]
  }

  export type SatelliteProjectCreateNestedOneWithoutEventsInput = {
    create?: XOR<SatelliteProjectCreateWithoutEventsInput, SatelliteProjectUncheckedCreateWithoutEventsInput>
    connectOrCreate?: SatelliteProjectCreateOrConnectWithoutEventsInput
    connect?: SatelliteProjectWhereUniqueInput
  }

  export type SatelliteProjectUpdateOneRequiredWithoutEventsNestedInput = {
    create?: XOR<SatelliteProjectCreateWithoutEventsInput, SatelliteProjectUncheckedCreateWithoutEventsInput>
    connectOrCreate?: SatelliteProjectCreateOrConnectWithoutEventsInput
    upsert?: SatelliteProjectUpsertWithoutEventsInput
    connect?: SatelliteProjectWhereUniqueInput
    update?: XOR<XOR<SatelliteProjectUpdateToOneWithWhereWithoutEventsInput, SatelliteProjectUpdateWithoutEventsInput>, SatelliteProjectUncheckedUpdateWithoutEventsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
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
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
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

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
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

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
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
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumHealthStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.HealthStatus | EnumHealthStatusFieldRefInput<$PrismaModel>
    in?: $Enums.HealthStatus[] | ListEnumHealthStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.HealthStatus[] | ListEnumHealthStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumHealthStatusFilter<$PrismaModel> | $Enums.HealthStatus
  }

  export type NestedEnumHealthStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.HealthStatus | EnumHealthStatusFieldRefInput<$PrismaModel>
    in?: $Enums.HealthStatus[] | ListEnumHealthStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.HealthStatus[] | ListEnumHealthStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumHealthStatusWithAggregatesFilter<$PrismaModel> | $Enums.HealthStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumHealthStatusFilter<$PrismaModel>
    _max?: NestedEnumHealthStatusFilter<$PrismaModel>
  }

  export type UserCreateWithoutPostsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutPostsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutPostsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
  }

  export type UserUpsertWithoutPostsInput = {
    update: XOR<UserUpdateWithoutPostsInput, UserUncheckedUpdateWithoutPostsInput>
    create: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPostsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPostsInput, UserUncheckedUpdateWithoutPostsInput>
  }

  export type UserUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutAccountsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    sessions?: SessionCreateNestedManyWithoutUserInput
    posts?: PostCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutAccountsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    posts?: PostUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutAccountsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
  }

  export type UserUpsertWithoutAccountsInput = {
    update: XOR<UserUpdateWithoutAccountsInput, UserUncheckedUpdateWithoutAccountsInput>
    create: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAccountsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAccountsInput, UserUncheckedUpdateWithoutAccountsInput>
  }

  export type UserUpdateWithoutAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUpdateManyWithoutUserNestedInput
    posts?: PostUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    posts?: PostUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type UserCreateWithoutSessionsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    accounts?: AccountCreateNestedManyWithoutUserInput
    posts?: PostCreateNestedManyWithoutCreatedByInput
  }

  export type UserUncheckedCreateWithoutSessionsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    posts?: PostUncheckedCreateNestedManyWithoutCreatedByInput
  }

  export type UserCreateOrConnectWithoutSessionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
  }

  export type UserUpsertWithoutSessionsInput = {
    update: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSessionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type UserUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUpdateManyWithoutUserNestedInput
    posts?: PostUpdateManyWithoutCreatedByNestedInput
  }

  export type UserUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    posts?: PostUncheckedUpdateManyWithoutCreatedByNestedInput
  }

  export type AccountCreateWithoutUserInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type AccountUncheckedCreateWithoutUserInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type AccountCreateOrConnectWithoutUserInput = {
    where: AccountWhereUniqueInput
    create: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput>
  }

  export type AccountCreateManyUserInputEnvelope = {
    data: AccountCreateManyUserInput | AccountCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SessionCreateWithoutUserInput = {
    id?: string
    sessionToken: string
    expires: Date | string
  }

  export type SessionUncheckedCreateWithoutUserInput = {
    id?: string
    sessionToken: string
    expires: Date | string
  }

  export type SessionCreateOrConnectWithoutUserInput = {
    where: SessionWhereUniqueInput
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionCreateManyUserInputEnvelope = {
    data: SessionCreateManyUserInput | SessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type PostCreateWithoutCreatedByInput = {
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PostUncheckedCreateWithoutCreatedByInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PostCreateOrConnectWithoutCreatedByInput = {
    where: PostWhereUniqueInput
    create: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput>
  }

  export type PostCreateManyCreatedByInputEnvelope = {
    data: PostCreateManyCreatedByInput | PostCreateManyCreatedByInput[]
    skipDuplicates?: boolean
  }

  export type AccountUpsertWithWhereUniqueWithoutUserInput = {
    where: AccountWhereUniqueInput
    update: XOR<AccountUpdateWithoutUserInput, AccountUncheckedUpdateWithoutUserInput>
    create: XOR<AccountCreateWithoutUserInput, AccountUncheckedCreateWithoutUserInput>
  }

  export type AccountUpdateWithWhereUniqueWithoutUserInput = {
    where: AccountWhereUniqueInput
    data: XOR<AccountUpdateWithoutUserInput, AccountUncheckedUpdateWithoutUserInput>
  }

  export type AccountUpdateManyWithWhereWithoutUserInput = {
    where: AccountScalarWhereInput
    data: XOR<AccountUpdateManyMutationInput, AccountUncheckedUpdateManyWithoutUserInput>
  }

  export type AccountScalarWhereInput = {
    AND?: AccountScalarWhereInput | AccountScalarWhereInput[]
    OR?: AccountScalarWhereInput[]
    NOT?: AccountScalarWhereInput | AccountScalarWhereInput[]
    id?: StringFilter<"Account"> | string
    userId?: StringFilter<"Account"> | string
    type?: StringFilter<"Account"> | string
    provider?: StringFilter<"Account"> | string
    providerAccountId?: StringFilter<"Account"> | string
    refresh_token?: StringNullableFilter<"Account"> | string | null
    access_token?: StringNullableFilter<"Account"> | string | null
    expires_at?: IntNullableFilter<"Account"> | number | null
    token_type?: StringNullableFilter<"Account"> | string | null
    scope?: StringNullableFilter<"Account"> | string | null
    id_token?: StringNullableFilter<"Account"> | string | null
    session_state?: StringNullableFilter<"Account"> | string | null
    refresh_token_expires_in?: IntNullableFilter<"Account"> | number | null
  }

  export type SessionUpsertWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    update: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionUpdateWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    data: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
  }

  export type SessionUpdateManyWithWhereWithoutUserInput = {
    where: SessionScalarWhereInput
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyWithoutUserInput>
  }

  export type SessionScalarWhereInput = {
    AND?: SessionScalarWhereInput | SessionScalarWhereInput[]
    OR?: SessionScalarWhereInput[]
    NOT?: SessionScalarWhereInput | SessionScalarWhereInput[]
    id?: StringFilter<"Session"> | string
    sessionToken?: StringFilter<"Session"> | string
    userId?: StringFilter<"Session"> | string
    expires?: DateTimeFilter<"Session"> | Date | string
  }

  export type PostUpsertWithWhereUniqueWithoutCreatedByInput = {
    where: PostWhereUniqueInput
    update: XOR<PostUpdateWithoutCreatedByInput, PostUncheckedUpdateWithoutCreatedByInput>
    create: XOR<PostCreateWithoutCreatedByInput, PostUncheckedCreateWithoutCreatedByInput>
  }

  export type PostUpdateWithWhereUniqueWithoutCreatedByInput = {
    where: PostWhereUniqueInput
    data: XOR<PostUpdateWithoutCreatedByInput, PostUncheckedUpdateWithoutCreatedByInput>
  }

  export type PostUpdateManyWithWhereWithoutCreatedByInput = {
    where: PostScalarWhereInput
    data: XOR<PostUpdateManyMutationInput, PostUncheckedUpdateManyWithoutCreatedByInput>
  }

  export type PostScalarWhereInput = {
    AND?: PostScalarWhereInput | PostScalarWhereInput[]
    OR?: PostScalarWhereInput[]
    NOT?: PostScalarWhereInput | PostScalarWhereInput[]
    id?: IntFilter<"Post"> | number
    name?: StringFilter<"Post"> | string
    createdAt?: DateTimeFilter<"Post"> | Date | string
    updatedAt?: DateTimeFilter<"Post"> | Date | string
    createdById?: StringFilter<"Post"> | string
  }

  export type ServiceCreateWithoutCategoryInput = {
    id?: string
    slug: string
    title: string
    description: string
    fullContent?: string | null
    features?: ServiceCreatefeaturesInput | string[]
    priceFrom: number
    priceNote?: string | null
    duration: string
    isPopular?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceUncheckedCreateWithoutCategoryInput = {
    id?: string
    slug: string
    title: string
    description: string
    fullContent?: string | null
    features?: ServiceCreatefeaturesInput | string[]
    priceFrom: number
    priceNote?: string | null
    duration: string
    isPopular?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceCreateOrConnectWithoutCategoryInput = {
    where: ServiceWhereUniqueInput
    create: XOR<ServiceCreateWithoutCategoryInput, ServiceUncheckedCreateWithoutCategoryInput>
  }

  export type ServiceCreateManyCategoryInputEnvelope = {
    data: ServiceCreateManyCategoryInput | ServiceCreateManyCategoryInput[]
    skipDuplicates?: boolean
  }

  export type ServiceUpsertWithWhereUniqueWithoutCategoryInput = {
    where: ServiceWhereUniqueInput
    update: XOR<ServiceUpdateWithoutCategoryInput, ServiceUncheckedUpdateWithoutCategoryInput>
    create: XOR<ServiceCreateWithoutCategoryInput, ServiceUncheckedCreateWithoutCategoryInput>
  }

  export type ServiceUpdateWithWhereUniqueWithoutCategoryInput = {
    where: ServiceWhereUniqueInput
    data: XOR<ServiceUpdateWithoutCategoryInput, ServiceUncheckedUpdateWithoutCategoryInput>
  }

  export type ServiceUpdateManyWithWhereWithoutCategoryInput = {
    where: ServiceScalarWhereInput
    data: XOR<ServiceUpdateManyMutationInput, ServiceUncheckedUpdateManyWithoutCategoryInput>
  }

  export type ServiceScalarWhereInput = {
    AND?: ServiceScalarWhereInput | ServiceScalarWhereInput[]
    OR?: ServiceScalarWhereInput[]
    NOT?: ServiceScalarWhereInput | ServiceScalarWhereInput[]
    id?: StringFilter<"Service"> | string
    slug?: StringFilter<"Service"> | string
    title?: StringFilter<"Service"> | string
    description?: StringFilter<"Service"> | string
    fullContent?: StringNullableFilter<"Service"> | string | null
    features?: StringNullableListFilter<"Service">
    priceFrom?: IntFilter<"Service"> | number
    priceNote?: StringNullableFilter<"Service"> | string | null
    duration?: StringFilter<"Service"> | string
    isPopular?: BoolFilter<"Service"> | boolean
    categoryId?: StringFilter<"Service"> | string
    createdAt?: DateTimeFilter<"Service"> | Date | string
    updatedAt?: DateTimeFilter<"Service"> | Date | string
  }

  export type ServiceCategoryCreateWithoutServicesInput = {
    id?: string
    slug: string
    title: string
    shortDesc: string
    fullDesc: string
    order?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceCategoryUncheckedCreateWithoutServicesInput = {
    id?: string
    slug: string
    title: string
    shortDesc: string
    fullDesc: string
    order?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceCategoryCreateOrConnectWithoutServicesInput = {
    where: ServiceCategoryWhereUniqueInput
    create: XOR<ServiceCategoryCreateWithoutServicesInput, ServiceCategoryUncheckedCreateWithoutServicesInput>
  }

  export type ServiceCategoryUpsertWithoutServicesInput = {
    update: XOR<ServiceCategoryUpdateWithoutServicesInput, ServiceCategoryUncheckedUpdateWithoutServicesInput>
    create: XOR<ServiceCategoryCreateWithoutServicesInput, ServiceCategoryUncheckedCreateWithoutServicesInput>
    where?: ServiceCategoryWhereInput
  }

  export type ServiceCategoryUpdateToOneWithWhereWithoutServicesInput = {
    where?: ServiceCategoryWhereInput
    data: XOR<ServiceCategoryUpdateWithoutServicesInput, ServiceCategoryUncheckedUpdateWithoutServicesInput>
  }

  export type ServiceCategoryUpdateWithoutServicesInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    shortDesc?: StringFieldUpdateOperationsInput | string
    fullDesc?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceCategoryUncheckedUpdateWithoutServicesInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    shortDesc?: StringFieldUpdateOperationsInput | string
    fullDesc?: StringFieldUpdateOperationsInput | string
    order?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type taxonomy_nodesCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    uid: string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedOneWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedOneWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
  }

  export type taxonomy_nodesUncheckedCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    uid: string
    primary_parent_uid?: string | null
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    replaced_by_uid?: string | null
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
  }

  export type taxonomy_nodesCreateOrConnectWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    where: taxonomy_nodesWhereUniqueInput
    create: XOR<taxonomy_nodesCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    uid: string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedOneWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
  }

  export type taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    uid: string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    replaced_by_uid?: string | null
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
  }

  export type taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    where: taxonomy_nodesWhereUniqueInput
    create: XOR<taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInputEnvelope = {
    data: taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput | taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput[]
    skipDuplicates?: boolean
  }

  export type taxonomy_nodesCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    uid: string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedOneWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedOneWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
  }

  export type taxonomy_nodesUncheckedCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    uid: string
    primary_parent_uid?: string | null
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    replaced_by_uid?: string | null
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
  }

  export type taxonomy_nodesCreateOrConnectWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    where: taxonomy_nodesWhereUniqueInput
    create: XOR<taxonomy_nodesCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    uid: string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedOneWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
  }

  export type taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    uid: string
    primary_parent_uid?: string | null
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedCreateNestedManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput
  }

  export type taxonomy_nodesCreateOrConnectWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    where: taxonomy_nodesWhereUniqueInput
    create: XOR<taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInputEnvelope = {
    data: taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput | taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput[]
    skipDuplicates?: boolean
  }

  export type taxonomy_nodesUpsertWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    update: XOR<taxonomy_nodesUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>
    create: XOR<taxonomy_nodesCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>
    where?: taxonomy_nodesWhereInput
  }

  export type taxonomy_nodesUpdateToOneWithWhereWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    where?: taxonomy_nodesWhereInput
    data: XOR<taxonomy_nodesUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUpdateOneWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUpdateOneWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput
  }

  export type taxonomy_nodesUncheckedUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primary_parent_uid?: NullableStringFieldUpdateOperationsInput | string | null
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    replaced_by_uid?: NullableStringFieldUpdateOperationsInput | string | null
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput
  }

  export type taxonomy_nodesUpsertWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    where: taxonomy_nodesWhereUniqueInput
    update: XOR<taxonomy_nodesUpdateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedUpdateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>
    create: XOR<taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesUpdateWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    where: taxonomy_nodesWhereUniqueInput
    data: XOR<taxonomy_nodesUpdateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedUpdateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesUpdateManyWithWhereWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    where: taxonomy_nodesScalarWhereInput
    data: XOR<taxonomy_nodesUpdateManyMutationInput, taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesScalarWhereInput = {
    AND?: taxonomy_nodesScalarWhereInput | taxonomy_nodesScalarWhereInput[]
    OR?: taxonomy_nodesScalarWhereInput[]
    NOT?: taxonomy_nodesScalarWhereInput | taxonomy_nodesScalarWhereInput[]
    uid?: StringFilter<"taxonomy_nodes"> | string
    primary_parent_uid?: StringNullableFilter<"taxonomy_nodes"> | string | null
    secondary_parent_uids?: JsonFilter<"taxonomy_nodes">
    tree_path?: StringFilter<"taxonomy_nodes"> | string
    level?: IntFilter<"taxonomy_nodes"> | number
    node_type?: StringFilter<"taxonomy_nodes"> | string
    version_added?: StringFilter<"taxonomy_nodes"> | string
    lifecycle_stage?: StringFilter<"taxonomy_nodes"> | string
    replaced_by_uid?: StringNullableFilter<"taxonomy_nodes"> | string | null
    review_date?: StringFilter<"taxonomy_nodes"> | string
    slug?: StringFilter<"taxonomy_nodes"> | string
    title?: StringFilter<"taxonomy_nodes"> | string
    semantic_summary?: StringFilter<"taxonomy_nodes"> | string
    synonyms?: JsonFilter<"taxonomy_nodes">
    negative_keywords?: JsonFilter<"taxonomy_nodes">
    artifact?: StringNullableFilter<"taxonomy_nodes"> | string | null
    kpi?: StringNullableFilter<"taxonomy_nodes"> | string | null
    pricing_model?: StringNullableFilter<"taxonomy_nodes"> | string | null
    tier?: StringNullableFilter<"taxonomy_nodes"> | string | null
    allowed_facets?: JsonFilter<"taxonomy_nodes">
    prerequisite_uids?: JsonFilter<"taxonomy_nodes">
    upsell_uids?: JsonFilter<"taxonomy_nodes">
    includes_uids?: JsonFilter<"taxonomy_nodes">
    price_from_kopecks?: IntNullableFilter<"taxonomy_nodes"> | number | null
    duration_days?: IntNullableFilter<"taxonomy_nodes"> | number | null
    is_featured?: BoolFilter<"taxonomy_nodes"> | boolean
    created_at?: DateTimeFilter<"taxonomy_nodes"> | Date | string
    updated_at?: DateTimeFilter<"taxonomy_nodes"> | Date | string
    sort_order?: IntFilter<"taxonomy_nodes"> | number
    deleted_at?: DateTimeNullableFilter<"taxonomy_nodes"> | Date | string | null
    seo_title?: StringNullableFilter<"taxonomy_nodes"> | string | null
    seo_description?: StringNullableFilter<"taxonomy_nodes"> | string | null
    og_image?: StringNullableFilter<"taxonomy_nodes"> | string | null
    no_index?: BoolFilter<"taxonomy_nodes"> | boolean
  }

  export type taxonomy_nodesUpsertWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    update: XOR<taxonomy_nodesUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>
    create: XOR<taxonomy_nodesCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>
    where?: taxonomy_nodesWhereInput
  }

  export type taxonomy_nodesUpdateToOneWithWhereWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    where?: taxonomy_nodesWhereInput
    data: XOR<taxonomy_nodesUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUpdateOneWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUpdateOneWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput
  }

  export type taxonomy_nodesUncheckedUpdateWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primary_parent_uid?: NullableStringFieldUpdateOperationsInput | string | null
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    replaced_by_uid?: NullableStringFieldUpdateOperationsInput | string | null
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput
  }

  export type taxonomy_nodesUpsertWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    where: taxonomy_nodesWhereUniqueInput
    update: XOR<taxonomy_nodesUpdateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedUpdateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>
    create: XOR<taxonomy_nodesCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedCreateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesUpdateWithWhereUniqueWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    where: taxonomy_nodesWhereUniqueInput
    data: XOR<taxonomy_nodesUpdateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput, taxonomy_nodesUncheckedUpdateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>
  }

  export type taxonomy_nodesUpdateManyWithWhereWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    where: taxonomy_nodesScalarWhereInput
    data: XOR<taxonomy_nodesUpdateManyMutationInput, taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput>
  }

  export type SatelliteEventLogCreateWithoutProjectInput = {
    id?: string
    eventType: string
    severity?: string
    payloadJson: JsonNullValueInput | InputJsonValue
    nonce: string
    isResolved?: boolean
    createdAt?: Date | string
  }

  export type SatelliteEventLogUncheckedCreateWithoutProjectInput = {
    id?: string
    eventType: string
    severity?: string
    payloadJson: JsonNullValueInput | InputJsonValue
    nonce: string
    isResolved?: boolean
    createdAt?: Date | string
  }

  export type SatelliteEventLogCreateOrConnectWithoutProjectInput = {
    where: SatelliteEventLogWhereUniqueInput
    create: XOR<SatelliteEventLogCreateWithoutProjectInput, SatelliteEventLogUncheckedCreateWithoutProjectInput>
  }

  export type SatelliteEventLogCreateManyProjectInputEnvelope = {
    data: SatelliteEventLogCreateManyProjectInput | SatelliteEventLogCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type SatelliteEventLogUpsertWithWhereUniqueWithoutProjectInput = {
    where: SatelliteEventLogWhereUniqueInput
    update: XOR<SatelliteEventLogUpdateWithoutProjectInput, SatelliteEventLogUncheckedUpdateWithoutProjectInput>
    create: XOR<SatelliteEventLogCreateWithoutProjectInput, SatelliteEventLogUncheckedCreateWithoutProjectInput>
  }

  export type SatelliteEventLogUpdateWithWhereUniqueWithoutProjectInput = {
    where: SatelliteEventLogWhereUniqueInput
    data: XOR<SatelliteEventLogUpdateWithoutProjectInput, SatelliteEventLogUncheckedUpdateWithoutProjectInput>
  }

  export type SatelliteEventLogUpdateManyWithWhereWithoutProjectInput = {
    where: SatelliteEventLogScalarWhereInput
    data: XOR<SatelliteEventLogUpdateManyMutationInput, SatelliteEventLogUncheckedUpdateManyWithoutProjectInput>
  }

  export type SatelliteEventLogScalarWhereInput = {
    AND?: SatelliteEventLogScalarWhereInput | SatelliteEventLogScalarWhereInput[]
    OR?: SatelliteEventLogScalarWhereInput[]
    NOT?: SatelliteEventLogScalarWhereInput | SatelliteEventLogScalarWhereInput[]
    id?: StringFilter<"SatelliteEventLog"> | string
    projectId?: StringFilter<"SatelliteEventLog"> | string
    eventType?: StringFilter<"SatelliteEventLog"> | string
    severity?: StringFilter<"SatelliteEventLog"> | string
    payloadJson?: JsonFilter<"SatelliteEventLog">
    nonce?: StringFilter<"SatelliteEventLog"> | string
    isResolved?: BoolFilter<"SatelliteEventLog"> | boolean
    createdAt?: DateTimeFilter<"SatelliteEventLog"> | Date | string
  }

  export type SatelliteProjectCreateWithoutEventsInput = {
    id?: string
    slug: string
    name: string
    domain?: string | null
    apiKeyHash: string
    webhookSecret: string
    isActive?: boolean
    preset?: string
    healthStatus?: $Enums.HealthStatus
    lastHeartbeatAt?: Date | string | null
    dbLatencyMs?: number | null
    currentReleaseSha?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SatelliteProjectUncheckedCreateWithoutEventsInput = {
    id?: string
    slug: string
    name: string
    domain?: string | null
    apiKeyHash: string
    webhookSecret: string
    isActive?: boolean
    preset?: string
    healthStatus?: $Enums.HealthStatus
    lastHeartbeatAt?: Date | string | null
    dbLatencyMs?: number | null
    currentReleaseSha?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SatelliteProjectCreateOrConnectWithoutEventsInput = {
    where: SatelliteProjectWhereUniqueInput
    create: XOR<SatelliteProjectCreateWithoutEventsInput, SatelliteProjectUncheckedCreateWithoutEventsInput>
  }

  export type SatelliteProjectUpsertWithoutEventsInput = {
    update: XOR<SatelliteProjectUpdateWithoutEventsInput, SatelliteProjectUncheckedUpdateWithoutEventsInput>
    create: XOR<SatelliteProjectCreateWithoutEventsInput, SatelliteProjectUncheckedCreateWithoutEventsInput>
    where?: SatelliteProjectWhereInput
  }

  export type SatelliteProjectUpdateToOneWithWhereWithoutEventsInput = {
    where?: SatelliteProjectWhereInput
    data: XOR<SatelliteProjectUpdateWithoutEventsInput, SatelliteProjectUncheckedUpdateWithoutEventsInput>
  }

  export type SatelliteProjectUpdateWithoutEventsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    domain?: NullableStringFieldUpdateOperationsInput | string | null
    apiKeyHash?: StringFieldUpdateOperationsInput | string
    webhookSecret?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    preset?: StringFieldUpdateOperationsInput | string
    healthStatus?: EnumHealthStatusFieldUpdateOperationsInput | $Enums.HealthStatus
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dbLatencyMs?: NullableIntFieldUpdateOperationsInput | number | null
    currentReleaseSha?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SatelliteProjectUncheckedUpdateWithoutEventsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    domain?: NullableStringFieldUpdateOperationsInput | string | null
    apiKeyHash?: StringFieldUpdateOperationsInput | string
    webhookSecret?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    preset?: StringFieldUpdateOperationsInput | string
    healthStatus?: EnumHealthStatusFieldUpdateOperationsInput | $Enums.HealthStatus
    lastHeartbeatAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dbLatencyMs?: NullableIntFieldUpdateOperationsInput | number | null
    currentReleaseSha?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AccountCreateManyUserInput = {
    id?: string
    type: string
    provider: string
    providerAccountId: string
    refresh_token?: string | null
    access_token?: string | null
    expires_at?: number | null
    token_type?: string | null
    scope?: string | null
    id_token?: string | null
    session_state?: string | null
    refresh_token_expires_in?: number | null
  }

  export type SessionCreateManyUserInput = {
    id?: string
    sessionToken: string
    expires: Date | string
  }

  export type PostCreateManyCreatedByInput = {
    id?: number
    name: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AccountUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AccountUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type AccountUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    provider?: StringFieldUpdateOperationsInput | string
    providerAccountId?: StringFieldUpdateOperationsInput | string
    refresh_token?: NullableStringFieldUpdateOperationsInput | string | null
    access_token?: NullableStringFieldUpdateOperationsInput | string | null
    expires_at?: NullableIntFieldUpdateOperationsInput | number | null
    token_type?: NullableStringFieldUpdateOperationsInput | string | null
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    id_token?: NullableStringFieldUpdateOperationsInput | string | null
    session_state?: NullableStringFieldUpdateOperationsInput | string | null
    refresh_token_expires_in?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionToken?: StringFieldUpdateOperationsInput | string
    expires?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUpdateWithoutCreatedByInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUncheckedUpdateWithoutCreatedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PostUncheckedUpdateManyWithoutCreatedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceCreateManyCategoryInput = {
    id?: string
    slug: string
    title: string
    description: string
    fullContent?: string | null
    features?: ServiceCreatefeaturesInput | string[]
    priceFrom: number
    priceNote?: string | null
    duration: string
    isPopular?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ServiceUpdateWithoutCategoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    fullContent?: NullableStringFieldUpdateOperationsInput | string | null
    features?: ServiceUpdatefeaturesInput | string[]
    priceFrom?: IntFieldUpdateOperationsInput | number
    priceNote?: NullableStringFieldUpdateOperationsInput | string | null
    duration?: StringFieldUpdateOperationsInput | string
    isPopular?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceUncheckedUpdateWithoutCategoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    fullContent?: NullableStringFieldUpdateOperationsInput | string | null
    features?: ServiceUpdatefeaturesInput | string[]
    priceFrom?: IntFieldUpdateOperationsInput | number
    priceNote?: NullableStringFieldUpdateOperationsInput | string | null
    duration?: StringFieldUpdateOperationsInput | string
    isPopular?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ServiceUncheckedUpdateManyWithoutCategoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    fullContent?: NullableStringFieldUpdateOperationsInput | string | null
    features?: ServiceUpdatefeaturesInput | string[]
    priceFrom?: IntFieldUpdateOperationsInput | number
    priceNote?: NullableStringFieldUpdateOperationsInput | string | null
    duration?: StringFieldUpdateOperationsInput | string
    isPopular?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    uid: string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    replaced_by_uid?: string | null
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
  }

  export type taxonomy_nodesCreateManyTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    uid: string
    primary_parent_uid?: string | null
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path: string
    level: number
    node_type: string
    version_added: string
    lifecycle_stage?: string
    review_date: string
    slug: string
    title: string
    semantic_summary: string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: string | null
    kpi?: string | null
    pricing_model?: string | null
    tier?: string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: number | null
    duration_days?: number | null
    is_featured?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    sort_order?: number
    deleted_at?: Date | string | null
    seo_title?: string | null
    seo_description?: string | null
    og_image?: string | null
    no_index?: boolean
  }

  export type taxonomy_nodesUpdateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput
    taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUpdateOneWithoutOther_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput
  }

  export type taxonomy_nodesUncheckedUpdateWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    replaced_by_uid?: NullableStringFieldUpdateOperationsInput | string | null
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput
  }

  export type taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    replaced_by_uid?: NullableStringFieldUpdateOperationsInput | string | null
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
  }

  export type taxonomy_nodesUpdateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
    taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUpdateOneWithoutOther_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput
  }

  export type taxonomy_nodesUncheckedUpdateWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primary_parent_uid?: NullableStringFieldUpdateOperationsInput | string | null
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
    other_taxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_primary_parent_uidTotaxonomy_nodesNestedInput
    other_taxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodes?: taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesNestedInput
  }

  export type taxonomy_nodesUncheckedUpdateManyWithoutTaxonomy_nodes_taxonomy_nodes_replaced_by_uidTotaxonomy_nodesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primary_parent_uid?: NullableStringFieldUpdateOperationsInput | string | null
    secondary_parent_uids?: JsonNullValueInput | InputJsonValue
    tree_path?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    node_type?: StringFieldUpdateOperationsInput | string
    version_added?: StringFieldUpdateOperationsInput | string
    lifecycle_stage?: StringFieldUpdateOperationsInput | string
    review_date?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semantic_summary?: StringFieldUpdateOperationsInput | string
    synonyms?: JsonNullValueInput | InputJsonValue
    negative_keywords?: JsonNullValueInput | InputJsonValue
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricing_model?: NullableStringFieldUpdateOperationsInput | string | null
    tier?: NullableStringFieldUpdateOperationsInput | string | null
    allowed_facets?: JsonNullValueInput | InputJsonValue
    prerequisite_uids?: JsonNullValueInput | InputJsonValue
    upsell_uids?: JsonNullValueInput | InputJsonValue
    includes_uids?: JsonNullValueInput | InputJsonValue
    price_from_kopecks?: NullableIntFieldUpdateOperationsInput | number | null
    duration_days?: NullableIntFieldUpdateOperationsInput | number | null
    is_featured?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    sort_order?: IntFieldUpdateOperationsInput | number
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    seo_title?: NullableStringFieldUpdateOperationsInput | string | null
    seo_description?: NullableStringFieldUpdateOperationsInput | string | null
    og_image?: NullableStringFieldUpdateOperationsInput | string | null
    no_index?: BoolFieldUpdateOperationsInput | boolean
  }

  export type SatelliteEventLogCreateManyProjectInput = {
    id?: string
    eventType: string
    severity?: string
    payloadJson: JsonNullValueInput | InputJsonValue
    nonce: string
    isResolved?: boolean
    createdAt?: Date | string
  }

  export type SatelliteEventLogUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    nonce?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SatelliteEventLogUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    nonce?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SatelliteEventLogUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    payloadJson?: JsonNullValueInput | InputJsonValue
    nonce?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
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