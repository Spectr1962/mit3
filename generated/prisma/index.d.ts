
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
 * Model TaxonomyNode
 * 
 */
export type TaxonomyNode = $Result.DefaultSelection<Prisma.$TaxonomyNodePayload>
/**
 * Model Bundle
 * 
 */
export type Bundle = $Result.DefaultSelection<Prisma.$BundlePayload>
/**
 * Model IndustryNode
 * 
 */
export type IndustryNode = $Result.DefaultSelection<Prisma.$IndustryNodePayload>
/**
 * Model NicheSolutionBridge
 * 
 */
export type NicheSolutionBridge = $Result.DefaultSelection<Prisma.$NicheSolutionBridgePayload>
/**
 * Model Order
 * 
 */
export type Order = $Result.DefaultSelection<Prisma.$OrderPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const NodeType: {
  domain: 'domain',
  category: 'category',
  class: 'class',
  atom: 'atom',
  bundle: 'bundle'
};

export type NodeType = (typeof NodeType)[keyof typeof NodeType]


export const LifecycleStage: {
  draft: 'draft',
  beta: 'beta',
  active: 'active',
  legacy: 'legacy',
  deprecated: 'deprecated'
};

export type LifecycleStage = (typeof LifecycleStage)[keyof typeof LifecycleStage]


export const ScaleTier: {
  T1_Solo: 'T1_Solo',
  T2_Small: 'T2_Small',
  T3_Mid: 'T3_Mid',
  T4_Enterprise: 'T4_Enterprise'
};

export type ScaleTier = (typeof ScaleTier)[keyof typeof ScaleTier]


export const InfraStage: {
  I0_Zero: 'I0_Zero',
  I1_Basic: 'I1_Basic',
  I2_CRM: 'I2_CRM',
  I3_Enterprise: 'I3_Enterprise'
};

export type InfraStage = (typeof InfraStage)[keyof typeof InfraStage]


export const IndexStatus: {
  NOINDEX: 'NOINDEX',
  INDEX: 'INDEX'
};

export type IndexStatus = (typeof IndexStatus)[keyof typeof IndexStatus]

}

export type NodeType = $Enums.NodeType

export const NodeType: typeof $Enums.NodeType

export type LifecycleStage = $Enums.LifecycleStage

export const LifecycleStage: typeof $Enums.LifecycleStage

export type ScaleTier = $Enums.ScaleTier

export const ScaleTier: typeof $Enums.ScaleTier

export type InfraStage = $Enums.InfraStage

export const InfraStage: typeof $Enums.InfraStage

export type IndexStatus = $Enums.IndexStatus

export const IndexStatus: typeof $Enums.IndexStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Accounts
 * const accounts = await prisma.account.findMany()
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
   * // Fetch zero or more Accounts
   * const accounts = await prisma.account.findMany()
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
   * `prisma.taxonomyNode`: Exposes CRUD operations for the **TaxonomyNode** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TaxonomyNodes
    * const taxonomyNodes = await prisma.taxonomyNode.findMany()
    * ```
    */
  get taxonomyNode(): Prisma.TaxonomyNodeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.bundle`: Exposes CRUD operations for the **Bundle** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Bundles
    * const bundles = await prisma.bundle.findMany()
    * ```
    */
  get bundle(): Prisma.BundleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.industryNode`: Exposes CRUD operations for the **IndustryNode** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more IndustryNodes
    * const industryNodes = await prisma.industryNode.findMany()
    * ```
    */
  get industryNode(): Prisma.IndustryNodeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.nicheSolutionBridge`: Exposes CRUD operations for the **NicheSolutionBridge** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more NicheSolutionBridges
    * const nicheSolutionBridges = await prisma.nicheSolutionBridge.findMany()
    * ```
    */
  get nicheSolutionBridge(): Prisma.NicheSolutionBridgeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.order`: Exposes CRUD operations for the **Order** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Orders
    * const orders = await prisma.order.findMany()
    * ```
    */
  get order(): Prisma.OrderDelegate<ExtArgs, ClientOptions>;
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
    Account: 'Account',
    Session: 'Session',
    User: 'User',
    VerificationToken: 'VerificationToken',
    TaxonomyNode: 'TaxonomyNode',
    Bundle: 'Bundle',
    IndustryNode: 'IndustryNode',
    NicheSolutionBridge: 'NicheSolutionBridge',
    Order: 'Order'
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
      modelProps: "account" | "session" | "user" | "verificationToken" | "taxonomyNode" | "bundle" | "industryNode" | "nicheSolutionBridge" | "order"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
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
      TaxonomyNode: {
        payload: Prisma.$TaxonomyNodePayload<ExtArgs>
        fields: Prisma.TaxonomyNodeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TaxonomyNodeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyNodePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TaxonomyNodeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyNodePayload>
          }
          findFirst: {
            args: Prisma.TaxonomyNodeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyNodePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TaxonomyNodeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyNodePayload>
          }
          findMany: {
            args: Prisma.TaxonomyNodeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyNodePayload>[]
          }
          create: {
            args: Prisma.TaxonomyNodeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyNodePayload>
          }
          createMany: {
            args: Prisma.TaxonomyNodeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TaxonomyNodeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyNodePayload>[]
          }
          delete: {
            args: Prisma.TaxonomyNodeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyNodePayload>
          }
          update: {
            args: Prisma.TaxonomyNodeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyNodePayload>
          }
          deleteMany: {
            args: Prisma.TaxonomyNodeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TaxonomyNodeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TaxonomyNodeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyNodePayload>[]
          }
          upsert: {
            args: Prisma.TaxonomyNodeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyNodePayload>
          }
          aggregate: {
            args: Prisma.TaxonomyNodeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTaxonomyNode>
          }
          groupBy: {
            args: Prisma.TaxonomyNodeGroupByArgs<ExtArgs>
            result: $Utils.Optional<TaxonomyNodeGroupByOutputType>[]
          }
          count: {
            args: Prisma.TaxonomyNodeCountArgs<ExtArgs>
            result: $Utils.Optional<TaxonomyNodeCountAggregateOutputType> | number
          }
        }
      }
      Bundle: {
        payload: Prisma.$BundlePayload<ExtArgs>
        fields: Prisma.BundleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BundleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BundlePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BundleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BundlePayload>
          }
          findFirst: {
            args: Prisma.BundleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BundlePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BundleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BundlePayload>
          }
          findMany: {
            args: Prisma.BundleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BundlePayload>[]
          }
          create: {
            args: Prisma.BundleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BundlePayload>
          }
          createMany: {
            args: Prisma.BundleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BundleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BundlePayload>[]
          }
          delete: {
            args: Prisma.BundleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BundlePayload>
          }
          update: {
            args: Prisma.BundleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BundlePayload>
          }
          deleteMany: {
            args: Prisma.BundleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BundleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BundleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BundlePayload>[]
          }
          upsert: {
            args: Prisma.BundleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BundlePayload>
          }
          aggregate: {
            args: Prisma.BundleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBundle>
          }
          groupBy: {
            args: Prisma.BundleGroupByArgs<ExtArgs>
            result: $Utils.Optional<BundleGroupByOutputType>[]
          }
          count: {
            args: Prisma.BundleCountArgs<ExtArgs>
            result: $Utils.Optional<BundleCountAggregateOutputType> | number
          }
        }
      }
      IndustryNode: {
        payload: Prisma.$IndustryNodePayload<ExtArgs>
        fields: Prisma.IndustryNodeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IndustryNodeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IndustryNodePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IndustryNodeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IndustryNodePayload>
          }
          findFirst: {
            args: Prisma.IndustryNodeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IndustryNodePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IndustryNodeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IndustryNodePayload>
          }
          findMany: {
            args: Prisma.IndustryNodeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IndustryNodePayload>[]
          }
          create: {
            args: Prisma.IndustryNodeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IndustryNodePayload>
          }
          createMany: {
            args: Prisma.IndustryNodeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IndustryNodeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IndustryNodePayload>[]
          }
          delete: {
            args: Prisma.IndustryNodeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IndustryNodePayload>
          }
          update: {
            args: Prisma.IndustryNodeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IndustryNodePayload>
          }
          deleteMany: {
            args: Prisma.IndustryNodeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IndustryNodeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.IndustryNodeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IndustryNodePayload>[]
          }
          upsert: {
            args: Prisma.IndustryNodeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IndustryNodePayload>
          }
          aggregate: {
            args: Prisma.IndustryNodeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIndustryNode>
          }
          groupBy: {
            args: Prisma.IndustryNodeGroupByArgs<ExtArgs>
            result: $Utils.Optional<IndustryNodeGroupByOutputType>[]
          }
          count: {
            args: Prisma.IndustryNodeCountArgs<ExtArgs>
            result: $Utils.Optional<IndustryNodeCountAggregateOutputType> | number
          }
        }
      }
      NicheSolutionBridge: {
        payload: Prisma.$NicheSolutionBridgePayload<ExtArgs>
        fields: Prisma.NicheSolutionBridgeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NicheSolutionBridgeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NicheSolutionBridgePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NicheSolutionBridgeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NicheSolutionBridgePayload>
          }
          findFirst: {
            args: Prisma.NicheSolutionBridgeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NicheSolutionBridgePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NicheSolutionBridgeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NicheSolutionBridgePayload>
          }
          findMany: {
            args: Prisma.NicheSolutionBridgeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NicheSolutionBridgePayload>[]
          }
          create: {
            args: Prisma.NicheSolutionBridgeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NicheSolutionBridgePayload>
          }
          createMany: {
            args: Prisma.NicheSolutionBridgeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NicheSolutionBridgeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NicheSolutionBridgePayload>[]
          }
          delete: {
            args: Prisma.NicheSolutionBridgeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NicheSolutionBridgePayload>
          }
          update: {
            args: Prisma.NicheSolutionBridgeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NicheSolutionBridgePayload>
          }
          deleteMany: {
            args: Prisma.NicheSolutionBridgeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NicheSolutionBridgeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NicheSolutionBridgeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NicheSolutionBridgePayload>[]
          }
          upsert: {
            args: Prisma.NicheSolutionBridgeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NicheSolutionBridgePayload>
          }
          aggregate: {
            args: Prisma.NicheSolutionBridgeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNicheSolutionBridge>
          }
          groupBy: {
            args: Prisma.NicheSolutionBridgeGroupByArgs<ExtArgs>
            result: $Utils.Optional<NicheSolutionBridgeGroupByOutputType>[]
          }
          count: {
            args: Prisma.NicheSolutionBridgeCountArgs<ExtArgs>
            result: $Utils.Optional<NicheSolutionBridgeCountAggregateOutputType> | number
          }
        }
      }
      Order: {
        payload: Prisma.$OrderPayload<ExtArgs>
        fields: Prisma.OrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findFirst: {
            args: Prisma.OrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findMany: {
            args: Prisma.OrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          create: {
            args: Prisma.OrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          createMany: {
            args: Prisma.OrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          delete: {
            args: Prisma.OrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          update: {
            args: Prisma.OrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          deleteMany: {
            args: Prisma.OrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          upsert: {
            args: Prisma.OrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          aggregate: {
            args: Prisma.OrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrder>
          }
          groupBy: {
            args: Prisma.OrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderCountArgs<ExtArgs>
            result: $Utils.Optional<OrderCountAggregateOutputType> | number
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
    account?: AccountOmit
    session?: SessionOmit
    user?: UserOmit
    verificationToken?: VerificationTokenOmit
    taxonomyNode?: TaxonomyNodeOmit
    bundle?: BundleOmit
    industryNode?: IndustryNodeOmit
    nicheSolutionBridge?: NicheSolutionBridgeOmit
    order?: OrderOmit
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
    orders: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    accounts?: boolean | UserCountOutputTypeCountAccountsArgs
    sessions?: boolean | UserCountOutputTypeCountSessionsArgs
    orders?: boolean | UserCountOutputTypeCountOrdersArgs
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
  export type UserCountOutputTypeCountOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
  }


  /**
   * Count Type TaxonomyNodeCountOutputType
   */

  export type TaxonomyNodeCountOutputType = {
    bridges: number
  }

  export type TaxonomyNodeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bridges?: boolean | TaxonomyNodeCountOutputTypeCountBridgesArgs
  }

  // Custom InputTypes
  /**
   * TaxonomyNodeCountOutputType without action
   */
  export type TaxonomyNodeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNodeCountOutputType
     */
    select?: TaxonomyNodeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TaxonomyNodeCountOutputType without action
   */
  export type TaxonomyNodeCountOutputTypeCountBridgesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NicheSolutionBridgeWhereInput
  }


  /**
   * Count Type BundleCountOutputType
   */

  export type BundleCountOutputType = {
    bridges: number
  }

  export type BundleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bridges?: boolean | BundleCountOutputTypeCountBridgesArgs
  }

  // Custom InputTypes
  /**
   * BundleCountOutputType without action
   */
  export type BundleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BundleCountOutputType
     */
    select?: BundleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * BundleCountOutputType without action
   */
  export type BundleCountOutputTypeCountBridgesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NicheSolutionBridgeWhereInput
  }


  /**
   * Count Type IndustryNodeCountOutputType
   */

  export type IndustryNodeCountOutputType = {
    bridges: number
  }

  export type IndustryNodeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bridges?: boolean | IndustryNodeCountOutputTypeCountBridgesArgs
  }

  // Custom InputTypes
  /**
   * IndustryNodeCountOutputType without action
   */
  export type IndustryNodeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNodeCountOutputType
     */
    select?: IndustryNodeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * IndustryNodeCountOutputType without action
   */
  export type IndustryNodeCountOutputTypeCountBridgesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NicheSolutionBridgeWhereInput
  }


  /**
   * Models
   */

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
    orders?: boolean | User$ordersArgs<ExtArgs>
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
    orders?: boolean | User$ordersArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      accounts: Prisma.$AccountPayload<ExtArgs>[]
      sessions: Prisma.$SessionPayload<ExtArgs>[]
      orders: Prisma.$OrderPayload<ExtArgs>[]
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
    orders<T extends User$ordersArgs<ExtArgs> = {}>(args?: Subset<T, User$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * User.orders
   */
  export type User$ordersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    cursor?: OrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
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
   * Model TaxonomyNode
   */

  export type AggregateTaxonomyNode = {
    _count: TaxonomyNodeCountAggregateOutputType | null
    _avg: TaxonomyNodeAvgAggregateOutputType | null
    _sum: TaxonomyNodeSumAggregateOutputType | null
    _min: TaxonomyNodeMinAggregateOutputType | null
    _max: TaxonomyNodeMaxAggregateOutputType | null
  }

  export type TaxonomyNodeAvgAggregateOutputType = {
    level: number | null
    startPriceRub: number | null
  }

  export type TaxonomyNodeSumAggregateOutputType = {
    level: number | null
    startPriceRub: number | null
  }

  export type TaxonomyNodeMinAggregateOutputType = {
    uid: string | null
    primaryParentUid: string | null
    treePath: string | null
    level: number | null
    nodeType: $Enums.NodeType | null
    slug: string | null
    title: string | null
    semanticSummary: string | null
    artifact: string | null
    kpi: string | null
    pricingModel: string | null
    tier: string | null
    startPriceRub: number | null
    versionAdded: string | null
    lifecycleStage: $Enums.LifecycleStage | null
    replacedByUid: string | null
    reviewDate: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TaxonomyNodeMaxAggregateOutputType = {
    uid: string | null
    primaryParentUid: string | null
    treePath: string | null
    level: number | null
    nodeType: $Enums.NodeType | null
    slug: string | null
    title: string | null
    semanticSummary: string | null
    artifact: string | null
    kpi: string | null
    pricingModel: string | null
    tier: string | null
    startPriceRub: number | null
    versionAdded: string | null
    lifecycleStage: $Enums.LifecycleStage | null
    replacedByUid: string | null
    reviewDate: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TaxonomyNodeCountAggregateOutputType = {
    uid: number
    primaryParentUid: number
    secondaryParentUids: number
    treePath: number
    level: number
    nodeType: number
    slug: number
    title: number
    semanticSummary: number
    synonyms: number
    negativeKeywords: number
    artifact: number
    kpi: number
    pricingModel: number
    tier: number
    startPriceRub: number
    allowedFacets: number
    prerequisiteUids: number
    upsellUids: number
    versionAdded: number
    lifecycleStage: number
    replacedByUid: number
    reviewDate: number
    seoContentJson: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TaxonomyNodeAvgAggregateInputType = {
    level?: true
    startPriceRub?: true
  }

  export type TaxonomyNodeSumAggregateInputType = {
    level?: true
    startPriceRub?: true
  }

  export type TaxonomyNodeMinAggregateInputType = {
    uid?: true
    primaryParentUid?: true
    treePath?: true
    level?: true
    nodeType?: true
    slug?: true
    title?: true
    semanticSummary?: true
    artifact?: true
    kpi?: true
    pricingModel?: true
    tier?: true
    startPriceRub?: true
    versionAdded?: true
    lifecycleStage?: true
    replacedByUid?: true
    reviewDate?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TaxonomyNodeMaxAggregateInputType = {
    uid?: true
    primaryParentUid?: true
    treePath?: true
    level?: true
    nodeType?: true
    slug?: true
    title?: true
    semanticSummary?: true
    artifact?: true
    kpi?: true
    pricingModel?: true
    tier?: true
    startPriceRub?: true
    versionAdded?: true
    lifecycleStage?: true
    replacedByUid?: true
    reviewDate?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TaxonomyNodeCountAggregateInputType = {
    uid?: true
    primaryParentUid?: true
    secondaryParentUids?: true
    treePath?: true
    level?: true
    nodeType?: true
    slug?: true
    title?: true
    semanticSummary?: true
    synonyms?: true
    negativeKeywords?: true
    artifact?: true
    kpi?: true
    pricingModel?: true
    tier?: true
    startPriceRub?: true
    allowedFacets?: true
    prerequisiteUids?: true
    upsellUids?: true
    versionAdded?: true
    lifecycleStage?: true
    replacedByUid?: true
    reviewDate?: true
    seoContentJson?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TaxonomyNodeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TaxonomyNode to aggregate.
     */
    where?: TaxonomyNodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TaxonomyNodes to fetch.
     */
    orderBy?: TaxonomyNodeOrderByWithRelationInput | TaxonomyNodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TaxonomyNodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TaxonomyNodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TaxonomyNodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TaxonomyNodes
    **/
    _count?: true | TaxonomyNodeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TaxonomyNodeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TaxonomyNodeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TaxonomyNodeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TaxonomyNodeMaxAggregateInputType
  }

  export type GetTaxonomyNodeAggregateType<T extends TaxonomyNodeAggregateArgs> = {
        [P in keyof T & keyof AggregateTaxonomyNode]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTaxonomyNode[P]>
      : GetScalarType<T[P], AggregateTaxonomyNode[P]>
  }




  export type TaxonomyNodeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TaxonomyNodeWhereInput
    orderBy?: TaxonomyNodeOrderByWithAggregationInput | TaxonomyNodeOrderByWithAggregationInput[]
    by: TaxonomyNodeScalarFieldEnum[] | TaxonomyNodeScalarFieldEnum
    having?: TaxonomyNodeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TaxonomyNodeCountAggregateInputType | true
    _avg?: TaxonomyNodeAvgAggregateInputType
    _sum?: TaxonomyNodeSumAggregateInputType
    _min?: TaxonomyNodeMinAggregateInputType
    _max?: TaxonomyNodeMaxAggregateInputType
  }

  export type TaxonomyNodeGroupByOutputType = {
    uid: string
    primaryParentUid: string | null
    secondaryParentUids: string[]
    treePath: string
    level: number
    nodeType: $Enums.NodeType
    slug: string
    title: string
    semanticSummary: string
    synonyms: string[]
    negativeKeywords: string[]
    artifact: string | null
    kpi: string | null
    pricingModel: string
    tier: string
    startPriceRub: number
    allowedFacets: string[]
    prerequisiteUids: string[]
    upsellUids: string[]
    versionAdded: string
    lifecycleStage: $Enums.LifecycleStage
    replacedByUid: string | null
    reviewDate: string | null
    seoContentJson: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: TaxonomyNodeCountAggregateOutputType | null
    _avg: TaxonomyNodeAvgAggregateOutputType | null
    _sum: TaxonomyNodeSumAggregateOutputType | null
    _min: TaxonomyNodeMinAggregateOutputType | null
    _max: TaxonomyNodeMaxAggregateOutputType | null
  }

  type GetTaxonomyNodeGroupByPayload<T extends TaxonomyNodeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TaxonomyNodeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TaxonomyNodeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TaxonomyNodeGroupByOutputType[P]>
            : GetScalarType<T[P], TaxonomyNodeGroupByOutputType[P]>
        }
      >
    >


  export type TaxonomyNodeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    uid?: boolean
    primaryParentUid?: boolean
    secondaryParentUids?: boolean
    treePath?: boolean
    level?: boolean
    nodeType?: boolean
    slug?: boolean
    title?: boolean
    semanticSummary?: boolean
    synonyms?: boolean
    negativeKeywords?: boolean
    artifact?: boolean
    kpi?: boolean
    pricingModel?: boolean
    tier?: boolean
    startPriceRub?: boolean
    allowedFacets?: boolean
    prerequisiteUids?: boolean
    upsellUids?: boolean
    versionAdded?: boolean
    lifecycleStage?: boolean
    replacedByUid?: boolean
    reviewDate?: boolean
    seoContentJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    bridges?: boolean | TaxonomyNode$bridgesArgs<ExtArgs>
    _count?: boolean | TaxonomyNodeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["taxonomyNode"]>

  export type TaxonomyNodeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    uid?: boolean
    primaryParentUid?: boolean
    secondaryParentUids?: boolean
    treePath?: boolean
    level?: boolean
    nodeType?: boolean
    slug?: boolean
    title?: boolean
    semanticSummary?: boolean
    synonyms?: boolean
    negativeKeywords?: boolean
    artifact?: boolean
    kpi?: boolean
    pricingModel?: boolean
    tier?: boolean
    startPriceRub?: boolean
    allowedFacets?: boolean
    prerequisiteUids?: boolean
    upsellUids?: boolean
    versionAdded?: boolean
    lifecycleStage?: boolean
    replacedByUid?: boolean
    reviewDate?: boolean
    seoContentJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["taxonomyNode"]>

  export type TaxonomyNodeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    uid?: boolean
    primaryParentUid?: boolean
    secondaryParentUids?: boolean
    treePath?: boolean
    level?: boolean
    nodeType?: boolean
    slug?: boolean
    title?: boolean
    semanticSummary?: boolean
    synonyms?: boolean
    negativeKeywords?: boolean
    artifact?: boolean
    kpi?: boolean
    pricingModel?: boolean
    tier?: boolean
    startPriceRub?: boolean
    allowedFacets?: boolean
    prerequisiteUids?: boolean
    upsellUids?: boolean
    versionAdded?: boolean
    lifecycleStage?: boolean
    replacedByUid?: boolean
    reviewDate?: boolean
    seoContentJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["taxonomyNode"]>

  export type TaxonomyNodeSelectScalar = {
    uid?: boolean
    primaryParentUid?: boolean
    secondaryParentUids?: boolean
    treePath?: boolean
    level?: boolean
    nodeType?: boolean
    slug?: boolean
    title?: boolean
    semanticSummary?: boolean
    synonyms?: boolean
    negativeKeywords?: boolean
    artifact?: boolean
    kpi?: boolean
    pricingModel?: boolean
    tier?: boolean
    startPriceRub?: boolean
    allowedFacets?: boolean
    prerequisiteUids?: boolean
    upsellUids?: boolean
    versionAdded?: boolean
    lifecycleStage?: boolean
    replacedByUid?: boolean
    reviewDate?: boolean
    seoContentJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TaxonomyNodeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"uid" | "primaryParentUid" | "secondaryParentUids" | "treePath" | "level" | "nodeType" | "slug" | "title" | "semanticSummary" | "synonyms" | "negativeKeywords" | "artifact" | "kpi" | "pricingModel" | "tier" | "startPriceRub" | "allowedFacets" | "prerequisiteUids" | "upsellUids" | "versionAdded" | "lifecycleStage" | "replacedByUid" | "reviewDate" | "seoContentJson" | "createdAt" | "updatedAt", ExtArgs["result"]["taxonomyNode"]>
  export type TaxonomyNodeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bridges?: boolean | TaxonomyNode$bridgesArgs<ExtArgs>
    _count?: boolean | TaxonomyNodeCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TaxonomyNodeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TaxonomyNodeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TaxonomyNodePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TaxonomyNode"
    objects: {
      bridges: Prisma.$NicheSolutionBridgePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      uid: string
      primaryParentUid: string | null
      secondaryParentUids: string[]
      treePath: string
      level: number
      nodeType: $Enums.NodeType
      slug: string
      title: string
      semanticSummary: string
      synonyms: string[]
      negativeKeywords: string[]
      artifact: string | null
      kpi: string | null
      pricingModel: string
      tier: string
      startPriceRub: number
      allowedFacets: string[]
      prerequisiteUids: string[]
      upsellUids: string[]
      versionAdded: string
      lifecycleStage: $Enums.LifecycleStage
      replacedByUid: string | null
      reviewDate: string | null
      seoContentJson: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["taxonomyNode"]>
    composites: {}
  }

  type TaxonomyNodeGetPayload<S extends boolean | null | undefined | TaxonomyNodeDefaultArgs> = $Result.GetResult<Prisma.$TaxonomyNodePayload, S>

  type TaxonomyNodeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TaxonomyNodeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TaxonomyNodeCountAggregateInputType | true
    }

  export interface TaxonomyNodeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TaxonomyNode'], meta: { name: 'TaxonomyNode' } }
    /**
     * Find zero or one TaxonomyNode that matches the filter.
     * @param {TaxonomyNodeFindUniqueArgs} args - Arguments to find a TaxonomyNode
     * @example
     * // Get one TaxonomyNode
     * const taxonomyNode = await prisma.taxonomyNode.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TaxonomyNodeFindUniqueArgs>(args: SelectSubset<T, TaxonomyNodeFindUniqueArgs<ExtArgs>>): Prisma__TaxonomyNodeClient<$Result.GetResult<Prisma.$TaxonomyNodePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TaxonomyNode that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TaxonomyNodeFindUniqueOrThrowArgs} args - Arguments to find a TaxonomyNode
     * @example
     * // Get one TaxonomyNode
     * const taxonomyNode = await prisma.taxonomyNode.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TaxonomyNodeFindUniqueOrThrowArgs>(args: SelectSubset<T, TaxonomyNodeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TaxonomyNodeClient<$Result.GetResult<Prisma.$TaxonomyNodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TaxonomyNode that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyNodeFindFirstArgs} args - Arguments to find a TaxonomyNode
     * @example
     * // Get one TaxonomyNode
     * const taxonomyNode = await prisma.taxonomyNode.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TaxonomyNodeFindFirstArgs>(args?: SelectSubset<T, TaxonomyNodeFindFirstArgs<ExtArgs>>): Prisma__TaxonomyNodeClient<$Result.GetResult<Prisma.$TaxonomyNodePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TaxonomyNode that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyNodeFindFirstOrThrowArgs} args - Arguments to find a TaxonomyNode
     * @example
     * // Get one TaxonomyNode
     * const taxonomyNode = await prisma.taxonomyNode.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TaxonomyNodeFindFirstOrThrowArgs>(args?: SelectSubset<T, TaxonomyNodeFindFirstOrThrowArgs<ExtArgs>>): Prisma__TaxonomyNodeClient<$Result.GetResult<Prisma.$TaxonomyNodePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TaxonomyNodes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyNodeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TaxonomyNodes
     * const taxonomyNodes = await prisma.taxonomyNode.findMany()
     * 
     * // Get first 10 TaxonomyNodes
     * const taxonomyNodes = await prisma.taxonomyNode.findMany({ take: 10 })
     * 
     * // Only select the `uid`
     * const taxonomyNodeWithUidOnly = await prisma.taxonomyNode.findMany({ select: { uid: true } })
     * 
     */
    findMany<T extends TaxonomyNodeFindManyArgs>(args?: SelectSubset<T, TaxonomyNodeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaxonomyNodePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TaxonomyNode.
     * @param {TaxonomyNodeCreateArgs} args - Arguments to create a TaxonomyNode.
     * @example
     * // Create one TaxonomyNode
     * const TaxonomyNode = await prisma.taxonomyNode.create({
     *   data: {
     *     // ... data to create a TaxonomyNode
     *   }
     * })
     * 
     */
    create<T extends TaxonomyNodeCreateArgs>(args: SelectSubset<T, TaxonomyNodeCreateArgs<ExtArgs>>): Prisma__TaxonomyNodeClient<$Result.GetResult<Prisma.$TaxonomyNodePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TaxonomyNodes.
     * @param {TaxonomyNodeCreateManyArgs} args - Arguments to create many TaxonomyNodes.
     * @example
     * // Create many TaxonomyNodes
     * const taxonomyNode = await prisma.taxonomyNode.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TaxonomyNodeCreateManyArgs>(args?: SelectSubset<T, TaxonomyNodeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TaxonomyNodes and returns the data saved in the database.
     * @param {TaxonomyNodeCreateManyAndReturnArgs} args - Arguments to create many TaxonomyNodes.
     * @example
     * // Create many TaxonomyNodes
     * const taxonomyNode = await prisma.taxonomyNode.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TaxonomyNodes and only return the `uid`
     * const taxonomyNodeWithUidOnly = await prisma.taxonomyNode.createManyAndReturn({
     *   select: { uid: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TaxonomyNodeCreateManyAndReturnArgs>(args?: SelectSubset<T, TaxonomyNodeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaxonomyNodePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TaxonomyNode.
     * @param {TaxonomyNodeDeleteArgs} args - Arguments to delete one TaxonomyNode.
     * @example
     * // Delete one TaxonomyNode
     * const TaxonomyNode = await prisma.taxonomyNode.delete({
     *   where: {
     *     // ... filter to delete one TaxonomyNode
     *   }
     * })
     * 
     */
    delete<T extends TaxonomyNodeDeleteArgs>(args: SelectSubset<T, TaxonomyNodeDeleteArgs<ExtArgs>>): Prisma__TaxonomyNodeClient<$Result.GetResult<Prisma.$TaxonomyNodePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TaxonomyNode.
     * @param {TaxonomyNodeUpdateArgs} args - Arguments to update one TaxonomyNode.
     * @example
     * // Update one TaxonomyNode
     * const taxonomyNode = await prisma.taxonomyNode.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TaxonomyNodeUpdateArgs>(args: SelectSubset<T, TaxonomyNodeUpdateArgs<ExtArgs>>): Prisma__TaxonomyNodeClient<$Result.GetResult<Prisma.$TaxonomyNodePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TaxonomyNodes.
     * @param {TaxonomyNodeDeleteManyArgs} args - Arguments to filter TaxonomyNodes to delete.
     * @example
     * // Delete a few TaxonomyNodes
     * const { count } = await prisma.taxonomyNode.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TaxonomyNodeDeleteManyArgs>(args?: SelectSubset<T, TaxonomyNodeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TaxonomyNodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyNodeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TaxonomyNodes
     * const taxonomyNode = await prisma.taxonomyNode.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TaxonomyNodeUpdateManyArgs>(args: SelectSubset<T, TaxonomyNodeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TaxonomyNodes and returns the data updated in the database.
     * @param {TaxonomyNodeUpdateManyAndReturnArgs} args - Arguments to update many TaxonomyNodes.
     * @example
     * // Update many TaxonomyNodes
     * const taxonomyNode = await prisma.taxonomyNode.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TaxonomyNodes and only return the `uid`
     * const taxonomyNodeWithUidOnly = await prisma.taxonomyNode.updateManyAndReturn({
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
    updateManyAndReturn<T extends TaxonomyNodeUpdateManyAndReturnArgs>(args: SelectSubset<T, TaxonomyNodeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaxonomyNodePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TaxonomyNode.
     * @param {TaxonomyNodeUpsertArgs} args - Arguments to update or create a TaxonomyNode.
     * @example
     * // Update or create a TaxonomyNode
     * const taxonomyNode = await prisma.taxonomyNode.upsert({
     *   create: {
     *     // ... data to create a TaxonomyNode
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TaxonomyNode we want to update
     *   }
     * })
     */
    upsert<T extends TaxonomyNodeUpsertArgs>(args: SelectSubset<T, TaxonomyNodeUpsertArgs<ExtArgs>>): Prisma__TaxonomyNodeClient<$Result.GetResult<Prisma.$TaxonomyNodePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TaxonomyNodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyNodeCountArgs} args - Arguments to filter TaxonomyNodes to count.
     * @example
     * // Count the number of TaxonomyNodes
     * const count = await prisma.taxonomyNode.count({
     *   where: {
     *     // ... the filter for the TaxonomyNodes we want to count
     *   }
     * })
    **/
    count<T extends TaxonomyNodeCountArgs>(
      args?: Subset<T, TaxonomyNodeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TaxonomyNodeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TaxonomyNode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyNodeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TaxonomyNodeAggregateArgs>(args: Subset<T, TaxonomyNodeAggregateArgs>): Prisma.PrismaPromise<GetTaxonomyNodeAggregateType<T>>

    /**
     * Group by TaxonomyNode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyNodeGroupByArgs} args - Group by arguments.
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
      T extends TaxonomyNodeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TaxonomyNodeGroupByArgs['orderBy'] }
        : { orderBy?: TaxonomyNodeGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TaxonomyNodeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTaxonomyNodeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TaxonomyNode model
   */
  readonly fields: TaxonomyNodeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TaxonomyNode.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TaxonomyNodeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    bridges<T extends TaxonomyNode$bridgesArgs<ExtArgs> = {}>(args?: Subset<T, TaxonomyNode$bridgesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the TaxonomyNode model
   */
  interface TaxonomyNodeFieldRefs {
    readonly uid: FieldRef<"TaxonomyNode", 'String'>
    readonly primaryParentUid: FieldRef<"TaxonomyNode", 'String'>
    readonly secondaryParentUids: FieldRef<"TaxonomyNode", 'String[]'>
    readonly treePath: FieldRef<"TaxonomyNode", 'String'>
    readonly level: FieldRef<"TaxonomyNode", 'Int'>
    readonly nodeType: FieldRef<"TaxonomyNode", 'NodeType'>
    readonly slug: FieldRef<"TaxonomyNode", 'String'>
    readonly title: FieldRef<"TaxonomyNode", 'String'>
    readonly semanticSummary: FieldRef<"TaxonomyNode", 'String'>
    readonly synonyms: FieldRef<"TaxonomyNode", 'String[]'>
    readonly negativeKeywords: FieldRef<"TaxonomyNode", 'String[]'>
    readonly artifact: FieldRef<"TaxonomyNode", 'String'>
    readonly kpi: FieldRef<"TaxonomyNode", 'String'>
    readonly pricingModel: FieldRef<"TaxonomyNode", 'String'>
    readonly tier: FieldRef<"TaxonomyNode", 'String'>
    readonly startPriceRub: FieldRef<"TaxonomyNode", 'Int'>
    readonly allowedFacets: FieldRef<"TaxonomyNode", 'String[]'>
    readonly prerequisiteUids: FieldRef<"TaxonomyNode", 'String[]'>
    readonly upsellUids: FieldRef<"TaxonomyNode", 'String[]'>
    readonly versionAdded: FieldRef<"TaxonomyNode", 'String'>
    readonly lifecycleStage: FieldRef<"TaxonomyNode", 'LifecycleStage'>
    readonly replacedByUid: FieldRef<"TaxonomyNode", 'String'>
    readonly reviewDate: FieldRef<"TaxonomyNode", 'String'>
    readonly seoContentJson: FieldRef<"TaxonomyNode", 'Json'>
    readonly createdAt: FieldRef<"TaxonomyNode", 'DateTime'>
    readonly updatedAt: FieldRef<"TaxonomyNode", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TaxonomyNode findUnique
   */
  export type TaxonomyNodeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyNodeInclude<ExtArgs> | null
    /**
     * Filter, which TaxonomyNode to fetch.
     */
    where: TaxonomyNodeWhereUniqueInput
  }

  /**
   * TaxonomyNode findUniqueOrThrow
   */
  export type TaxonomyNodeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyNodeInclude<ExtArgs> | null
    /**
     * Filter, which TaxonomyNode to fetch.
     */
    where: TaxonomyNodeWhereUniqueInput
  }

  /**
   * TaxonomyNode findFirst
   */
  export type TaxonomyNodeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyNodeInclude<ExtArgs> | null
    /**
     * Filter, which TaxonomyNode to fetch.
     */
    where?: TaxonomyNodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TaxonomyNodes to fetch.
     */
    orderBy?: TaxonomyNodeOrderByWithRelationInput | TaxonomyNodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TaxonomyNodes.
     */
    cursor?: TaxonomyNodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TaxonomyNodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TaxonomyNodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TaxonomyNodes.
     */
    distinct?: TaxonomyNodeScalarFieldEnum | TaxonomyNodeScalarFieldEnum[]
  }

  /**
   * TaxonomyNode findFirstOrThrow
   */
  export type TaxonomyNodeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyNodeInclude<ExtArgs> | null
    /**
     * Filter, which TaxonomyNode to fetch.
     */
    where?: TaxonomyNodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TaxonomyNodes to fetch.
     */
    orderBy?: TaxonomyNodeOrderByWithRelationInput | TaxonomyNodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TaxonomyNodes.
     */
    cursor?: TaxonomyNodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TaxonomyNodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TaxonomyNodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TaxonomyNodes.
     */
    distinct?: TaxonomyNodeScalarFieldEnum | TaxonomyNodeScalarFieldEnum[]
  }

  /**
   * TaxonomyNode findMany
   */
  export type TaxonomyNodeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyNodeInclude<ExtArgs> | null
    /**
     * Filter, which TaxonomyNodes to fetch.
     */
    where?: TaxonomyNodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TaxonomyNodes to fetch.
     */
    orderBy?: TaxonomyNodeOrderByWithRelationInput | TaxonomyNodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TaxonomyNodes.
     */
    cursor?: TaxonomyNodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TaxonomyNodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TaxonomyNodes.
     */
    skip?: number
    distinct?: TaxonomyNodeScalarFieldEnum | TaxonomyNodeScalarFieldEnum[]
  }

  /**
   * TaxonomyNode create
   */
  export type TaxonomyNodeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyNodeInclude<ExtArgs> | null
    /**
     * The data needed to create a TaxonomyNode.
     */
    data: XOR<TaxonomyNodeCreateInput, TaxonomyNodeUncheckedCreateInput>
  }

  /**
   * TaxonomyNode createMany
   */
  export type TaxonomyNodeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TaxonomyNodes.
     */
    data: TaxonomyNodeCreateManyInput | TaxonomyNodeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TaxonomyNode createManyAndReturn
   */
  export type TaxonomyNodeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * The data used to create many TaxonomyNodes.
     */
    data: TaxonomyNodeCreateManyInput | TaxonomyNodeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TaxonomyNode update
   */
  export type TaxonomyNodeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyNodeInclude<ExtArgs> | null
    /**
     * The data needed to update a TaxonomyNode.
     */
    data: XOR<TaxonomyNodeUpdateInput, TaxonomyNodeUncheckedUpdateInput>
    /**
     * Choose, which TaxonomyNode to update.
     */
    where: TaxonomyNodeWhereUniqueInput
  }

  /**
   * TaxonomyNode updateMany
   */
  export type TaxonomyNodeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TaxonomyNodes.
     */
    data: XOR<TaxonomyNodeUpdateManyMutationInput, TaxonomyNodeUncheckedUpdateManyInput>
    /**
     * Filter which TaxonomyNodes to update
     */
    where?: TaxonomyNodeWhereInput
    /**
     * Limit how many TaxonomyNodes to update.
     */
    limit?: number
  }

  /**
   * TaxonomyNode updateManyAndReturn
   */
  export type TaxonomyNodeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * The data used to update TaxonomyNodes.
     */
    data: XOR<TaxonomyNodeUpdateManyMutationInput, TaxonomyNodeUncheckedUpdateManyInput>
    /**
     * Filter which TaxonomyNodes to update
     */
    where?: TaxonomyNodeWhereInput
    /**
     * Limit how many TaxonomyNodes to update.
     */
    limit?: number
  }

  /**
   * TaxonomyNode upsert
   */
  export type TaxonomyNodeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyNodeInclude<ExtArgs> | null
    /**
     * The filter to search for the TaxonomyNode to update in case it exists.
     */
    where: TaxonomyNodeWhereUniqueInput
    /**
     * In case the TaxonomyNode found by the `where` argument doesn't exist, create a new TaxonomyNode with this data.
     */
    create: XOR<TaxonomyNodeCreateInput, TaxonomyNodeUncheckedCreateInput>
    /**
     * In case the TaxonomyNode was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TaxonomyNodeUpdateInput, TaxonomyNodeUncheckedUpdateInput>
  }

  /**
   * TaxonomyNode delete
   */
  export type TaxonomyNodeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyNodeInclude<ExtArgs> | null
    /**
     * Filter which TaxonomyNode to delete.
     */
    where: TaxonomyNodeWhereUniqueInput
  }

  /**
   * TaxonomyNode deleteMany
   */
  export type TaxonomyNodeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TaxonomyNodes to delete
     */
    where?: TaxonomyNodeWhereInput
    /**
     * Limit how many TaxonomyNodes to delete.
     */
    limit?: number
  }

  /**
   * TaxonomyNode.bridges
   */
  export type TaxonomyNode$bridgesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
    where?: NicheSolutionBridgeWhereInput
    orderBy?: NicheSolutionBridgeOrderByWithRelationInput | NicheSolutionBridgeOrderByWithRelationInput[]
    cursor?: NicheSolutionBridgeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NicheSolutionBridgeScalarFieldEnum | NicheSolutionBridgeScalarFieldEnum[]
  }

  /**
   * TaxonomyNode without action
   */
  export type TaxonomyNodeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyNodeInclude<ExtArgs> | null
  }


  /**
   * Model Bundle
   */

  export type AggregateBundle = {
    _count: BundleCountAggregateOutputType | null
    _avg: BundleAvgAggregateOutputType | null
    _sum: BundleSumAggregateOutputType | null
    _min: BundleMinAggregateOutputType | null
    _max: BundleMaxAggregateOutputType | null
  }

  export type BundleAvgAggregateOutputType = {
    passThroughCost: number | null
    aiValueBase: number | null
  }

  export type BundleSumAggregateOutputType = {
    passThroughCost: number | null
    aiValueBase: number | null
  }

  export type BundleMinAggregateOutputType = {
    uid: string | null
    primaryParentUid: string | null
    treePath: string | null
    slug: string | null
    title: string | null
    semanticSummary: string | null
    artifact: string | null
    kpi: string | null
    pricingModel: string | null
    tier: string | null
    passThroughCost: number | null
    aiValueBase: number | null
    requiredPrerequisiteUid: string | null
    clientPrecondition: string | null
    externalCosts: string | null
    retainerUpsellUid: string | null
    pwaRetentionHook: string | null
    lifecycleStage: $Enums.LifecycleStage | null
    replacedByUid: string | null
    versionAdded: string | null
    reviewDate: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BundleMaxAggregateOutputType = {
    uid: string | null
    primaryParentUid: string | null
    treePath: string | null
    slug: string | null
    title: string | null
    semanticSummary: string | null
    artifact: string | null
    kpi: string | null
    pricingModel: string | null
    tier: string | null
    passThroughCost: number | null
    aiValueBase: number | null
    requiredPrerequisiteUid: string | null
    clientPrecondition: string | null
    externalCosts: string | null
    retainerUpsellUid: string | null
    pwaRetentionHook: string | null
    lifecycleStage: $Enums.LifecycleStage | null
    replacedByUid: string | null
    versionAdded: string | null
    reviewDate: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BundleCountAggregateOutputType = {
    uid: number
    primaryParentUid: number
    secondaryParentUids: number
    treePath: number
    slug: number
    title: number
    semanticSummary: number
    synonyms: number
    negativeKeywords: number
    artifact: number
    kpi: number
    pricingModel: number
    tier: number
    passThroughCost: number
    aiValueBase: number
    requiredPrerequisiteUid: number
    includesUids: number
    prerequisiteUids: number
    upsellUids: number
    allowedFacets: number
    clientPrecondition: number
    externalCosts: number
    retainerUpsellUid: number
    pwaRetentionHook: number
    lifecycleStage: number
    replacedByUid: number
    versionAdded: number
    reviewDate: number
    seoContentJson: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type BundleAvgAggregateInputType = {
    passThroughCost?: true
    aiValueBase?: true
  }

  export type BundleSumAggregateInputType = {
    passThroughCost?: true
    aiValueBase?: true
  }

  export type BundleMinAggregateInputType = {
    uid?: true
    primaryParentUid?: true
    treePath?: true
    slug?: true
    title?: true
    semanticSummary?: true
    artifact?: true
    kpi?: true
    pricingModel?: true
    tier?: true
    passThroughCost?: true
    aiValueBase?: true
    requiredPrerequisiteUid?: true
    clientPrecondition?: true
    externalCosts?: true
    retainerUpsellUid?: true
    pwaRetentionHook?: true
    lifecycleStage?: true
    replacedByUid?: true
    versionAdded?: true
    reviewDate?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BundleMaxAggregateInputType = {
    uid?: true
    primaryParentUid?: true
    treePath?: true
    slug?: true
    title?: true
    semanticSummary?: true
    artifact?: true
    kpi?: true
    pricingModel?: true
    tier?: true
    passThroughCost?: true
    aiValueBase?: true
    requiredPrerequisiteUid?: true
    clientPrecondition?: true
    externalCosts?: true
    retainerUpsellUid?: true
    pwaRetentionHook?: true
    lifecycleStage?: true
    replacedByUid?: true
    versionAdded?: true
    reviewDate?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BundleCountAggregateInputType = {
    uid?: true
    primaryParentUid?: true
    secondaryParentUids?: true
    treePath?: true
    slug?: true
    title?: true
    semanticSummary?: true
    synonyms?: true
    negativeKeywords?: true
    artifact?: true
    kpi?: true
    pricingModel?: true
    tier?: true
    passThroughCost?: true
    aiValueBase?: true
    requiredPrerequisiteUid?: true
    includesUids?: true
    prerequisiteUids?: true
    upsellUids?: true
    allowedFacets?: true
    clientPrecondition?: true
    externalCosts?: true
    retainerUpsellUid?: true
    pwaRetentionHook?: true
    lifecycleStage?: true
    replacedByUid?: true
    versionAdded?: true
    reviewDate?: true
    seoContentJson?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type BundleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Bundle to aggregate.
     */
    where?: BundleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bundles to fetch.
     */
    orderBy?: BundleOrderByWithRelationInput | BundleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BundleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bundles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bundles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Bundles
    **/
    _count?: true | BundleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BundleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BundleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BundleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BundleMaxAggregateInputType
  }

  export type GetBundleAggregateType<T extends BundleAggregateArgs> = {
        [P in keyof T & keyof AggregateBundle]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBundle[P]>
      : GetScalarType<T[P], AggregateBundle[P]>
  }




  export type BundleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BundleWhereInput
    orderBy?: BundleOrderByWithAggregationInput | BundleOrderByWithAggregationInput[]
    by: BundleScalarFieldEnum[] | BundleScalarFieldEnum
    having?: BundleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BundleCountAggregateInputType | true
    _avg?: BundleAvgAggregateInputType
    _sum?: BundleSumAggregateInputType
    _min?: BundleMinAggregateInputType
    _max?: BundleMaxAggregateInputType
  }

  export type BundleGroupByOutputType = {
    uid: string
    primaryParentUid: string
    secondaryParentUids: string[]
    treePath: string
    slug: string
    title: string
    semanticSummary: string
    synonyms: string[]
    negativeKeywords: string[]
    artifact: string
    kpi: string
    pricingModel: string
    tier: string
    passThroughCost: number
    aiValueBase: number
    requiredPrerequisiteUid: string | null
    includesUids: string[]
    prerequisiteUids: string[]
    upsellUids: string[]
    allowedFacets: string[]
    clientPrecondition: string
    externalCosts: string
    retainerUpsellUid: string | null
    pwaRetentionHook: string
    lifecycleStage: $Enums.LifecycleStage
    replacedByUid: string | null
    versionAdded: string
    reviewDate: string | null
    seoContentJson: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: BundleCountAggregateOutputType | null
    _avg: BundleAvgAggregateOutputType | null
    _sum: BundleSumAggregateOutputType | null
    _min: BundleMinAggregateOutputType | null
    _max: BundleMaxAggregateOutputType | null
  }

  type GetBundleGroupByPayload<T extends BundleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BundleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BundleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BundleGroupByOutputType[P]>
            : GetScalarType<T[P], BundleGroupByOutputType[P]>
        }
      >
    >


  export type BundleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    uid?: boolean
    primaryParentUid?: boolean
    secondaryParentUids?: boolean
    treePath?: boolean
    slug?: boolean
    title?: boolean
    semanticSummary?: boolean
    synonyms?: boolean
    negativeKeywords?: boolean
    artifact?: boolean
    kpi?: boolean
    pricingModel?: boolean
    tier?: boolean
    passThroughCost?: boolean
    aiValueBase?: boolean
    requiredPrerequisiteUid?: boolean
    includesUids?: boolean
    prerequisiteUids?: boolean
    upsellUids?: boolean
    allowedFacets?: boolean
    clientPrecondition?: boolean
    externalCosts?: boolean
    retainerUpsellUid?: boolean
    pwaRetentionHook?: boolean
    lifecycleStage?: boolean
    replacedByUid?: boolean
    versionAdded?: boolean
    reviewDate?: boolean
    seoContentJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    bridges?: boolean | Bundle$bridgesArgs<ExtArgs>
    _count?: boolean | BundleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bundle"]>

  export type BundleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    uid?: boolean
    primaryParentUid?: boolean
    secondaryParentUids?: boolean
    treePath?: boolean
    slug?: boolean
    title?: boolean
    semanticSummary?: boolean
    synonyms?: boolean
    negativeKeywords?: boolean
    artifact?: boolean
    kpi?: boolean
    pricingModel?: boolean
    tier?: boolean
    passThroughCost?: boolean
    aiValueBase?: boolean
    requiredPrerequisiteUid?: boolean
    includesUids?: boolean
    prerequisiteUids?: boolean
    upsellUids?: boolean
    allowedFacets?: boolean
    clientPrecondition?: boolean
    externalCosts?: boolean
    retainerUpsellUid?: boolean
    pwaRetentionHook?: boolean
    lifecycleStage?: boolean
    replacedByUid?: boolean
    versionAdded?: boolean
    reviewDate?: boolean
    seoContentJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["bundle"]>

  export type BundleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    uid?: boolean
    primaryParentUid?: boolean
    secondaryParentUids?: boolean
    treePath?: boolean
    slug?: boolean
    title?: boolean
    semanticSummary?: boolean
    synonyms?: boolean
    negativeKeywords?: boolean
    artifact?: boolean
    kpi?: boolean
    pricingModel?: boolean
    tier?: boolean
    passThroughCost?: boolean
    aiValueBase?: boolean
    requiredPrerequisiteUid?: boolean
    includesUids?: boolean
    prerequisiteUids?: boolean
    upsellUids?: boolean
    allowedFacets?: boolean
    clientPrecondition?: boolean
    externalCosts?: boolean
    retainerUpsellUid?: boolean
    pwaRetentionHook?: boolean
    lifecycleStage?: boolean
    replacedByUid?: boolean
    versionAdded?: boolean
    reviewDate?: boolean
    seoContentJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["bundle"]>

  export type BundleSelectScalar = {
    uid?: boolean
    primaryParentUid?: boolean
    secondaryParentUids?: boolean
    treePath?: boolean
    slug?: boolean
    title?: boolean
    semanticSummary?: boolean
    synonyms?: boolean
    negativeKeywords?: boolean
    artifact?: boolean
    kpi?: boolean
    pricingModel?: boolean
    tier?: boolean
    passThroughCost?: boolean
    aiValueBase?: boolean
    requiredPrerequisiteUid?: boolean
    includesUids?: boolean
    prerequisiteUids?: boolean
    upsellUids?: boolean
    allowedFacets?: boolean
    clientPrecondition?: boolean
    externalCosts?: boolean
    retainerUpsellUid?: boolean
    pwaRetentionHook?: boolean
    lifecycleStage?: boolean
    replacedByUid?: boolean
    versionAdded?: boolean
    reviewDate?: boolean
    seoContentJson?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type BundleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"uid" | "primaryParentUid" | "secondaryParentUids" | "treePath" | "slug" | "title" | "semanticSummary" | "synonyms" | "negativeKeywords" | "artifact" | "kpi" | "pricingModel" | "tier" | "passThroughCost" | "aiValueBase" | "requiredPrerequisiteUid" | "includesUids" | "prerequisiteUids" | "upsellUids" | "allowedFacets" | "clientPrecondition" | "externalCosts" | "retainerUpsellUid" | "pwaRetentionHook" | "lifecycleStage" | "replacedByUid" | "versionAdded" | "reviewDate" | "seoContentJson" | "createdAt" | "updatedAt", ExtArgs["result"]["bundle"]>
  export type BundleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bridges?: boolean | Bundle$bridgesArgs<ExtArgs>
    _count?: boolean | BundleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type BundleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type BundleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $BundlePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Bundle"
    objects: {
      bridges: Prisma.$NicheSolutionBridgePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      uid: string
      primaryParentUid: string
      secondaryParentUids: string[]
      treePath: string
      slug: string
      title: string
      semanticSummary: string
      synonyms: string[]
      negativeKeywords: string[]
      artifact: string
      kpi: string
      pricingModel: string
      tier: string
      passThroughCost: number
      aiValueBase: number
      requiredPrerequisiteUid: string | null
      includesUids: string[]
      prerequisiteUids: string[]
      upsellUids: string[]
      allowedFacets: string[]
      clientPrecondition: string
      externalCosts: string
      retainerUpsellUid: string | null
      pwaRetentionHook: string
      lifecycleStage: $Enums.LifecycleStage
      replacedByUid: string | null
      versionAdded: string
      reviewDate: string | null
      seoContentJson: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["bundle"]>
    composites: {}
  }

  type BundleGetPayload<S extends boolean | null | undefined | BundleDefaultArgs> = $Result.GetResult<Prisma.$BundlePayload, S>

  type BundleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BundleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BundleCountAggregateInputType | true
    }

  export interface BundleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Bundle'], meta: { name: 'Bundle' } }
    /**
     * Find zero or one Bundle that matches the filter.
     * @param {BundleFindUniqueArgs} args - Arguments to find a Bundle
     * @example
     * // Get one Bundle
     * const bundle = await prisma.bundle.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BundleFindUniqueArgs>(args: SelectSubset<T, BundleFindUniqueArgs<ExtArgs>>): Prisma__BundleClient<$Result.GetResult<Prisma.$BundlePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Bundle that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BundleFindUniqueOrThrowArgs} args - Arguments to find a Bundle
     * @example
     * // Get one Bundle
     * const bundle = await prisma.bundle.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BundleFindUniqueOrThrowArgs>(args: SelectSubset<T, BundleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BundleClient<$Result.GetResult<Prisma.$BundlePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Bundle that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BundleFindFirstArgs} args - Arguments to find a Bundle
     * @example
     * // Get one Bundle
     * const bundle = await prisma.bundle.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BundleFindFirstArgs>(args?: SelectSubset<T, BundleFindFirstArgs<ExtArgs>>): Prisma__BundleClient<$Result.GetResult<Prisma.$BundlePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Bundle that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BundleFindFirstOrThrowArgs} args - Arguments to find a Bundle
     * @example
     * // Get one Bundle
     * const bundle = await prisma.bundle.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BundleFindFirstOrThrowArgs>(args?: SelectSubset<T, BundleFindFirstOrThrowArgs<ExtArgs>>): Prisma__BundleClient<$Result.GetResult<Prisma.$BundlePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Bundles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BundleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Bundles
     * const bundles = await prisma.bundle.findMany()
     * 
     * // Get first 10 Bundles
     * const bundles = await prisma.bundle.findMany({ take: 10 })
     * 
     * // Only select the `uid`
     * const bundleWithUidOnly = await prisma.bundle.findMany({ select: { uid: true } })
     * 
     */
    findMany<T extends BundleFindManyArgs>(args?: SelectSubset<T, BundleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BundlePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Bundle.
     * @param {BundleCreateArgs} args - Arguments to create a Bundle.
     * @example
     * // Create one Bundle
     * const Bundle = await prisma.bundle.create({
     *   data: {
     *     // ... data to create a Bundle
     *   }
     * })
     * 
     */
    create<T extends BundleCreateArgs>(args: SelectSubset<T, BundleCreateArgs<ExtArgs>>): Prisma__BundleClient<$Result.GetResult<Prisma.$BundlePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Bundles.
     * @param {BundleCreateManyArgs} args - Arguments to create many Bundles.
     * @example
     * // Create many Bundles
     * const bundle = await prisma.bundle.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BundleCreateManyArgs>(args?: SelectSubset<T, BundleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Bundles and returns the data saved in the database.
     * @param {BundleCreateManyAndReturnArgs} args - Arguments to create many Bundles.
     * @example
     * // Create many Bundles
     * const bundle = await prisma.bundle.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Bundles and only return the `uid`
     * const bundleWithUidOnly = await prisma.bundle.createManyAndReturn({
     *   select: { uid: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BundleCreateManyAndReturnArgs>(args?: SelectSubset<T, BundleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BundlePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Bundle.
     * @param {BundleDeleteArgs} args - Arguments to delete one Bundle.
     * @example
     * // Delete one Bundle
     * const Bundle = await prisma.bundle.delete({
     *   where: {
     *     // ... filter to delete one Bundle
     *   }
     * })
     * 
     */
    delete<T extends BundleDeleteArgs>(args: SelectSubset<T, BundleDeleteArgs<ExtArgs>>): Prisma__BundleClient<$Result.GetResult<Prisma.$BundlePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Bundle.
     * @param {BundleUpdateArgs} args - Arguments to update one Bundle.
     * @example
     * // Update one Bundle
     * const bundle = await prisma.bundle.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BundleUpdateArgs>(args: SelectSubset<T, BundleUpdateArgs<ExtArgs>>): Prisma__BundleClient<$Result.GetResult<Prisma.$BundlePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Bundles.
     * @param {BundleDeleteManyArgs} args - Arguments to filter Bundles to delete.
     * @example
     * // Delete a few Bundles
     * const { count } = await prisma.bundle.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BundleDeleteManyArgs>(args?: SelectSubset<T, BundleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Bundles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BundleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Bundles
     * const bundle = await prisma.bundle.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BundleUpdateManyArgs>(args: SelectSubset<T, BundleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Bundles and returns the data updated in the database.
     * @param {BundleUpdateManyAndReturnArgs} args - Arguments to update many Bundles.
     * @example
     * // Update many Bundles
     * const bundle = await prisma.bundle.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Bundles and only return the `uid`
     * const bundleWithUidOnly = await prisma.bundle.updateManyAndReturn({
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
    updateManyAndReturn<T extends BundleUpdateManyAndReturnArgs>(args: SelectSubset<T, BundleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BundlePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Bundle.
     * @param {BundleUpsertArgs} args - Arguments to update or create a Bundle.
     * @example
     * // Update or create a Bundle
     * const bundle = await prisma.bundle.upsert({
     *   create: {
     *     // ... data to create a Bundle
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Bundle we want to update
     *   }
     * })
     */
    upsert<T extends BundleUpsertArgs>(args: SelectSubset<T, BundleUpsertArgs<ExtArgs>>): Prisma__BundleClient<$Result.GetResult<Prisma.$BundlePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Bundles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BundleCountArgs} args - Arguments to filter Bundles to count.
     * @example
     * // Count the number of Bundles
     * const count = await prisma.bundle.count({
     *   where: {
     *     // ... the filter for the Bundles we want to count
     *   }
     * })
    **/
    count<T extends BundleCountArgs>(
      args?: Subset<T, BundleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BundleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Bundle.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BundleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BundleAggregateArgs>(args: Subset<T, BundleAggregateArgs>): Prisma.PrismaPromise<GetBundleAggregateType<T>>

    /**
     * Group by Bundle.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BundleGroupByArgs} args - Group by arguments.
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
      T extends BundleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BundleGroupByArgs['orderBy'] }
        : { orderBy?: BundleGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BundleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBundleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Bundle model
   */
  readonly fields: BundleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Bundle.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BundleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    bridges<T extends Bundle$bridgesArgs<ExtArgs> = {}>(args?: Subset<T, Bundle$bridgesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Bundle model
   */
  interface BundleFieldRefs {
    readonly uid: FieldRef<"Bundle", 'String'>
    readonly primaryParentUid: FieldRef<"Bundle", 'String'>
    readonly secondaryParentUids: FieldRef<"Bundle", 'String[]'>
    readonly treePath: FieldRef<"Bundle", 'String'>
    readonly slug: FieldRef<"Bundle", 'String'>
    readonly title: FieldRef<"Bundle", 'String'>
    readonly semanticSummary: FieldRef<"Bundle", 'String'>
    readonly synonyms: FieldRef<"Bundle", 'String[]'>
    readonly negativeKeywords: FieldRef<"Bundle", 'String[]'>
    readonly artifact: FieldRef<"Bundle", 'String'>
    readonly kpi: FieldRef<"Bundle", 'String'>
    readonly pricingModel: FieldRef<"Bundle", 'String'>
    readonly tier: FieldRef<"Bundle", 'String'>
    readonly passThroughCost: FieldRef<"Bundle", 'Int'>
    readonly aiValueBase: FieldRef<"Bundle", 'Int'>
    readonly requiredPrerequisiteUid: FieldRef<"Bundle", 'String'>
    readonly includesUids: FieldRef<"Bundle", 'String[]'>
    readonly prerequisiteUids: FieldRef<"Bundle", 'String[]'>
    readonly upsellUids: FieldRef<"Bundle", 'String[]'>
    readonly allowedFacets: FieldRef<"Bundle", 'String[]'>
    readonly clientPrecondition: FieldRef<"Bundle", 'String'>
    readonly externalCosts: FieldRef<"Bundle", 'String'>
    readonly retainerUpsellUid: FieldRef<"Bundle", 'String'>
    readonly pwaRetentionHook: FieldRef<"Bundle", 'String'>
    readonly lifecycleStage: FieldRef<"Bundle", 'LifecycleStage'>
    readonly replacedByUid: FieldRef<"Bundle", 'String'>
    readonly versionAdded: FieldRef<"Bundle", 'String'>
    readonly reviewDate: FieldRef<"Bundle", 'String'>
    readonly seoContentJson: FieldRef<"Bundle", 'Json'>
    readonly createdAt: FieldRef<"Bundle", 'DateTime'>
    readonly updatedAt: FieldRef<"Bundle", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Bundle findUnique
   */
  export type BundleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BundleInclude<ExtArgs> | null
    /**
     * Filter, which Bundle to fetch.
     */
    where: BundleWhereUniqueInput
  }

  /**
   * Bundle findUniqueOrThrow
   */
  export type BundleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BundleInclude<ExtArgs> | null
    /**
     * Filter, which Bundle to fetch.
     */
    where: BundleWhereUniqueInput
  }

  /**
   * Bundle findFirst
   */
  export type BundleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BundleInclude<ExtArgs> | null
    /**
     * Filter, which Bundle to fetch.
     */
    where?: BundleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bundles to fetch.
     */
    orderBy?: BundleOrderByWithRelationInput | BundleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Bundles.
     */
    cursor?: BundleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bundles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bundles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Bundles.
     */
    distinct?: BundleScalarFieldEnum | BundleScalarFieldEnum[]
  }

  /**
   * Bundle findFirstOrThrow
   */
  export type BundleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BundleInclude<ExtArgs> | null
    /**
     * Filter, which Bundle to fetch.
     */
    where?: BundleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bundles to fetch.
     */
    orderBy?: BundleOrderByWithRelationInput | BundleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Bundles.
     */
    cursor?: BundleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bundles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bundles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Bundles.
     */
    distinct?: BundleScalarFieldEnum | BundleScalarFieldEnum[]
  }

  /**
   * Bundle findMany
   */
  export type BundleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BundleInclude<ExtArgs> | null
    /**
     * Filter, which Bundles to fetch.
     */
    where?: BundleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bundles to fetch.
     */
    orderBy?: BundleOrderByWithRelationInput | BundleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Bundles.
     */
    cursor?: BundleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bundles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bundles.
     */
    skip?: number
    distinct?: BundleScalarFieldEnum | BundleScalarFieldEnum[]
  }

  /**
   * Bundle create
   */
  export type BundleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BundleInclude<ExtArgs> | null
    /**
     * The data needed to create a Bundle.
     */
    data: XOR<BundleCreateInput, BundleUncheckedCreateInput>
  }

  /**
   * Bundle createMany
   */
  export type BundleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Bundles.
     */
    data: BundleCreateManyInput | BundleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Bundle createManyAndReturn
   */
  export type BundleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * The data used to create many Bundles.
     */
    data: BundleCreateManyInput | BundleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Bundle update
   */
  export type BundleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BundleInclude<ExtArgs> | null
    /**
     * The data needed to update a Bundle.
     */
    data: XOR<BundleUpdateInput, BundleUncheckedUpdateInput>
    /**
     * Choose, which Bundle to update.
     */
    where: BundleWhereUniqueInput
  }

  /**
   * Bundle updateMany
   */
  export type BundleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Bundles.
     */
    data: XOR<BundleUpdateManyMutationInput, BundleUncheckedUpdateManyInput>
    /**
     * Filter which Bundles to update
     */
    where?: BundleWhereInput
    /**
     * Limit how many Bundles to update.
     */
    limit?: number
  }

  /**
   * Bundle updateManyAndReturn
   */
  export type BundleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * The data used to update Bundles.
     */
    data: XOR<BundleUpdateManyMutationInput, BundleUncheckedUpdateManyInput>
    /**
     * Filter which Bundles to update
     */
    where?: BundleWhereInput
    /**
     * Limit how many Bundles to update.
     */
    limit?: number
  }

  /**
   * Bundle upsert
   */
  export type BundleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BundleInclude<ExtArgs> | null
    /**
     * The filter to search for the Bundle to update in case it exists.
     */
    where: BundleWhereUniqueInput
    /**
     * In case the Bundle found by the `where` argument doesn't exist, create a new Bundle with this data.
     */
    create: XOR<BundleCreateInput, BundleUncheckedCreateInput>
    /**
     * In case the Bundle was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BundleUpdateInput, BundleUncheckedUpdateInput>
  }

  /**
   * Bundle delete
   */
  export type BundleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BundleInclude<ExtArgs> | null
    /**
     * Filter which Bundle to delete.
     */
    where: BundleWhereUniqueInput
  }

  /**
   * Bundle deleteMany
   */
  export type BundleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Bundles to delete
     */
    where?: BundleWhereInput
    /**
     * Limit how many Bundles to delete.
     */
    limit?: number
  }

  /**
   * Bundle.bridges
   */
  export type Bundle$bridgesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
    where?: NicheSolutionBridgeWhereInput
    orderBy?: NicheSolutionBridgeOrderByWithRelationInput | NicheSolutionBridgeOrderByWithRelationInput[]
    cursor?: NicheSolutionBridgeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NicheSolutionBridgeScalarFieldEnum | NicheSolutionBridgeScalarFieldEnum[]
  }

  /**
   * Bundle without action
   */
  export type BundleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BundleInclude<ExtArgs> | null
  }


  /**
   * Model IndustryNode
   */

  export type AggregateIndustryNode = {
    _count: IndustryNodeCountAggregateOutputType | null
    _avg: IndustryNodeAvgAggregateOutputType | null
    _sum: IndustryNodeSumAggregateOutputType | null
    _min: IndustryNodeMinAggregateOutputType | null
    _max: IndustryNodeMaxAggregateOutputType | null
  }

  export type IndustryNodeAvgAggregateOutputType = {
    level: number | null
    complexityMultiplier: number | null
  }

  export type IndustryNodeSumAggregateOutputType = {
    level: number | null
    complexityMultiplier: number | null
  }

  export type IndustryNodeMinAggregateOutputType = {
    uid: string | null
    parentUid: string | null
    level: number | null
    slug: string | null
    title: string | null
    facetCode: string | null
    complexityMultiplier: number | null
    checkRange: string | null
    marginRange: string | null
    peakSeason: string | null
    complianceRules: string | null
    mainPain: string | null
    scopeOut: string | null
    routingRule: string | null
    aiHookTitle: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type IndustryNodeMaxAggregateOutputType = {
    uid: string | null
    parentUid: string | null
    level: number | null
    slug: string | null
    title: string | null
    facetCode: string | null
    complexityMultiplier: number | null
    checkRange: string | null
    marginRange: string | null
    peakSeason: string | null
    complianceRules: string | null
    mainPain: string | null
    scopeOut: string | null
    routingRule: string | null
    aiHookTitle: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type IndustryNodeCountAggregateOutputType = {
    uid: number
    parentUid: number
    level: number
    slug: number
    title: number
    facetCode: number
    complexityMultiplier: number
    checkRange: number
    marginRange: number
    peakSeason: number
    complianceRules: number
    mainPain: number
    scopeOut: number
    routingRule: number
    entryBundles: number
    aiHookTitle: number
    qualifierQuestions: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type IndustryNodeAvgAggregateInputType = {
    level?: true
    complexityMultiplier?: true
  }

  export type IndustryNodeSumAggregateInputType = {
    level?: true
    complexityMultiplier?: true
  }

  export type IndustryNodeMinAggregateInputType = {
    uid?: true
    parentUid?: true
    level?: true
    slug?: true
    title?: true
    facetCode?: true
    complexityMultiplier?: true
    checkRange?: true
    marginRange?: true
    peakSeason?: true
    complianceRules?: true
    mainPain?: true
    scopeOut?: true
    routingRule?: true
    aiHookTitle?: true
    createdAt?: true
    updatedAt?: true
  }

  export type IndustryNodeMaxAggregateInputType = {
    uid?: true
    parentUid?: true
    level?: true
    slug?: true
    title?: true
    facetCode?: true
    complexityMultiplier?: true
    checkRange?: true
    marginRange?: true
    peakSeason?: true
    complianceRules?: true
    mainPain?: true
    scopeOut?: true
    routingRule?: true
    aiHookTitle?: true
    createdAt?: true
    updatedAt?: true
  }

  export type IndustryNodeCountAggregateInputType = {
    uid?: true
    parentUid?: true
    level?: true
    slug?: true
    title?: true
    facetCode?: true
    complexityMultiplier?: true
    checkRange?: true
    marginRange?: true
    peakSeason?: true
    complianceRules?: true
    mainPain?: true
    scopeOut?: true
    routingRule?: true
    entryBundles?: true
    aiHookTitle?: true
    qualifierQuestions?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type IndustryNodeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IndustryNode to aggregate.
     */
    where?: IndustryNodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IndustryNodes to fetch.
     */
    orderBy?: IndustryNodeOrderByWithRelationInput | IndustryNodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: IndustryNodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IndustryNodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IndustryNodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned IndustryNodes
    **/
    _count?: true | IndustryNodeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: IndustryNodeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: IndustryNodeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: IndustryNodeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: IndustryNodeMaxAggregateInputType
  }

  export type GetIndustryNodeAggregateType<T extends IndustryNodeAggregateArgs> = {
        [P in keyof T & keyof AggregateIndustryNode]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIndustryNode[P]>
      : GetScalarType<T[P], AggregateIndustryNode[P]>
  }




  export type IndustryNodeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IndustryNodeWhereInput
    orderBy?: IndustryNodeOrderByWithAggregationInput | IndustryNodeOrderByWithAggregationInput[]
    by: IndustryNodeScalarFieldEnum[] | IndustryNodeScalarFieldEnum
    having?: IndustryNodeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IndustryNodeCountAggregateInputType | true
    _avg?: IndustryNodeAvgAggregateInputType
    _sum?: IndustryNodeSumAggregateInputType
    _min?: IndustryNodeMinAggregateInputType
    _max?: IndustryNodeMaxAggregateInputType
  }

  export type IndustryNodeGroupByOutputType = {
    uid: string
    parentUid: string | null
    level: number
    slug: string
    title: string
    facetCode: string
    complexityMultiplier: number
    checkRange: string | null
    marginRange: string | null
    peakSeason: string | null
    complianceRules: string
    mainPain: string
    scopeOut: string | null
    routingRule: string | null
    entryBundles: string[]
    aiHookTitle: string | null
    qualifierQuestions: JsonValue | null
    createdAt: Date
    updatedAt: Date
    _count: IndustryNodeCountAggregateOutputType | null
    _avg: IndustryNodeAvgAggregateOutputType | null
    _sum: IndustryNodeSumAggregateOutputType | null
    _min: IndustryNodeMinAggregateOutputType | null
    _max: IndustryNodeMaxAggregateOutputType | null
  }

  type GetIndustryNodeGroupByPayload<T extends IndustryNodeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IndustryNodeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IndustryNodeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IndustryNodeGroupByOutputType[P]>
            : GetScalarType<T[P], IndustryNodeGroupByOutputType[P]>
        }
      >
    >


  export type IndustryNodeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    uid?: boolean
    parentUid?: boolean
    level?: boolean
    slug?: boolean
    title?: boolean
    facetCode?: boolean
    complexityMultiplier?: boolean
    checkRange?: boolean
    marginRange?: boolean
    peakSeason?: boolean
    complianceRules?: boolean
    mainPain?: boolean
    scopeOut?: boolean
    routingRule?: boolean
    entryBundles?: boolean
    aiHookTitle?: boolean
    qualifierQuestions?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    bridges?: boolean | IndustryNode$bridgesArgs<ExtArgs>
    _count?: boolean | IndustryNodeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["industryNode"]>

  export type IndustryNodeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    uid?: boolean
    parentUid?: boolean
    level?: boolean
    slug?: boolean
    title?: boolean
    facetCode?: boolean
    complexityMultiplier?: boolean
    checkRange?: boolean
    marginRange?: boolean
    peakSeason?: boolean
    complianceRules?: boolean
    mainPain?: boolean
    scopeOut?: boolean
    routingRule?: boolean
    entryBundles?: boolean
    aiHookTitle?: boolean
    qualifierQuestions?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["industryNode"]>

  export type IndustryNodeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    uid?: boolean
    parentUid?: boolean
    level?: boolean
    slug?: boolean
    title?: boolean
    facetCode?: boolean
    complexityMultiplier?: boolean
    checkRange?: boolean
    marginRange?: boolean
    peakSeason?: boolean
    complianceRules?: boolean
    mainPain?: boolean
    scopeOut?: boolean
    routingRule?: boolean
    entryBundles?: boolean
    aiHookTitle?: boolean
    qualifierQuestions?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["industryNode"]>

  export type IndustryNodeSelectScalar = {
    uid?: boolean
    parentUid?: boolean
    level?: boolean
    slug?: boolean
    title?: boolean
    facetCode?: boolean
    complexityMultiplier?: boolean
    checkRange?: boolean
    marginRange?: boolean
    peakSeason?: boolean
    complianceRules?: boolean
    mainPain?: boolean
    scopeOut?: boolean
    routingRule?: boolean
    entryBundles?: boolean
    aiHookTitle?: boolean
    qualifierQuestions?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type IndustryNodeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"uid" | "parentUid" | "level" | "slug" | "title" | "facetCode" | "complexityMultiplier" | "checkRange" | "marginRange" | "peakSeason" | "complianceRules" | "mainPain" | "scopeOut" | "routingRule" | "entryBundles" | "aiHookTitle" | "qualifierQuestions" | "createdAt" | "updatedAt", ExtArgs["result"]["industryNode"]>
  export type IndustryNodeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bridges?: boolean | IndustryNode$bridgesArgs<ExtArgs>
    _count?: boolean | IndustryNodeCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type IndustryNodeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type IndustryNodeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $IndustryNodePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "IndustryNode"
    objects: {
      bridges: Prisma.$NicheSolutionBridgePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      uid: string
      parentUid: string | null
      level: number
      slug: string
      title: string
      facetCode: string
      complexityMultiplier: number
      checkRange: string | null
      marginRange: string | null
      peakSeason: string | null
      complianceRules: string
      mainPain: string
      scopeOut: string | null
      routingRule: string | null
      entryBundles: string[]
      aiHookTitle: string | null
      qualifierQuestions: Prisma.JsonValue | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["industryNode"]>
    composites: {}
  }

  type IndustryNodeGetPayload<S extends boolean | null | undefined | IndustryNodeDefaultArgs> = $Result.GetResult<Prisma.$IndustryNodePayload, S>

  type IndustryNodeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<IndustryNodeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: IndustryNodeCountAggregateInputType | true
    }

  export interface IndustryNodeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['IndustryNode'], meta: { name: 'IndustryNode' } }
    /**
     * Find zero or one IndustryNode that matches the filter.
     * @param {IndustryNodeFindUniqueArgs} args - Arguments to find a IndustryNode
     * @example
     * // Get one IndustryNode
     * const industryNode = await prisma.industryNode.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IndustryNodeFindUniqueArgs>(args: SelectSubset<T, IndustryNodeFindUniqueArgs<ExtArgs>>): Prisma__IndustryNodeClient<$Result.GetResult<Prisma.$IndustryNodePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one IndustryNode that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {IndustryNodeFindUniqueOrThrowArgs} args - Arguments to find a IndustryNode
     * @example
     * // Get one IndustryNode
     * const industryNode = await prisma.industryNode.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IndustryNodeFindUniqueOrThrowArgs>(args: SelectSubset<T, IndustryNodeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IndustryNodeClient<$Result.GetResult<Prisma.$IndustryNodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IndustryNode that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IndustryNodeFindFirstArgs} args - Arguments to find a IndustryNode
     * @example
     * // Get one IndustryNode
     * const industryNode = await prisma.industryNode.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IndustryNodeFindFirstArgs>(args?: SelectSubset<T, IndustryNodeFindFirstArgs<ExtArgs>>): Prisma__IndustryNodeClient<$Result.GetResult<Prisma.$IndustryNodePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first IndustryNode that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IndustryNodeFindFirstOrThrowArgs} args - Arguments to find a IndustryNode
     * @example
     * // Get one IndustryNode
     * const industryNode = await prisma.industryNode.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IndustryNodeFindFirstOrThrowArgs>(args?: SelectSubset<T, IndustryNodeFindFirstOrThrowArgs<ExtArgs>>): Prisma__IndustryNodeClient<$Result.GetResult<Prisma.$IndustryNodePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more IndustryNodes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IndustryNodeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all IndustryNodes
     * const industryNodes = await prisma.industryNode.findMany()
     * 
     * // Get first 10 IndustryNodes
     * const industryNodes = await prisma.industryNode.findMany({ take: 10 })
     * 
     * // Only select the `uid`
     * const industryNodeWithUidOnly = await prisma.industryNode.findMany({ select: { uid: true } })
     * 
     */
    findMany<T extends IndustryNodeFindManyArgs>(args?: SelectSubset<T, IndustryNodeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IndustryNodePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a IndustryNode.
     * @param {IndustryNodeCreateArgs} args - Arguments to create a IndustryNode.
     * @example
     * // Create one IndustryNode
     * const IndustryNode = await prisma.industryNode.create({
     *   data: {
     *     // ... data to create a IndustryNode
     *   }
     * })
     * 
     */
    create<T extends IndustryNodeCreateArgs>(args: SelectSubset<T, IndustryNodeCreateArgs<ExtArgs>>): Prisma__IndustryNodeClient<$Result.GetResult<Prisma.$IndustryNodePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many IndustryNodes.
     * @param {IndustryNodeCreateManyArgs} args - Arguments to create many IndustryNodes.
     * @example
     * // Create many IndustryNodes
     * const industryNode = await prisma.industryNode.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends IndustryNodeCreateManyArgs>(args?: SelectSubset<T, IndustryNodeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many IndustryNodes and returns the data saved in the database.
     * @param {IndustryNodeCreateManyAndReturnArgs} args - Arguments to create many IndustryNodes.
     * @example
     * // Create many IndustryNodes
     * const industryNode = await prisma.industryNode.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many IndustryNodes and only return the `uid`
     * const industryNodeWithUidOnly = await prisma.industryNode.createManyAndReturn({
     *   select: { uid: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends IndustryNodeCreateManyAndReturnArgs>(args?: SelectSubset<T, IndustryNodeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IndustryNodePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a IndustryNode.
     * @param {IndustryNodeDeleteArgs} args - Arguments to delete one IndustryNode.
     * @example
     * // Delete one IndustryNode
     * const IndustryNode = await prisma.industryNode.delete({
     *   where: {
     *     // ... filter to delete one IndustryNode
     *   }
     * })
     * 
     */
    delete<T extends IndustryNodeDeleteArgs>(args: SelectSubset<T, IndustryNodeDeleteArgs<ExtArgs>>): Prisma__IndustryNodeClient<$Result.GetResult<Prisma.$IndustryNodePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one IndustryNode.
     * @param {IndustryNodeUpdateArgs} args - Arguments to update one IndustryNode.
     * @example
     * // Update one IndustryNode
     * const industryNode = await prisma.industryNode.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends IndustryNodeUpdateArgs>(args: SelectSubset<T, IndustryNodeUpdateArgs<ExtArgs>>): Prisma__IndustryNodeClient<$Result.GetResult<Prisma.$IndustryNodePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more IndustryNodes.
     * @param {IndustryNodeDeleteManyArgs} args - Arguments to filter IndustryNodes to delete.
     * @example
     * // Delete a few IndustryNodes
     * const { count } = await prisma.industryNode.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends IndustryNodeDeleteManyArgs>(args?: SelectSubset<T, IndustryNodeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IndustryNodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IndustryNodeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many IndustryNodes
     * const industryNode = await prisma.industryNode.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends IndustryNodeUpdateManyArgs>(args: SelectSubset<T, IndustryNodeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more IndustryNodes and returns the data updated in the database.
     * @param {IndustryNodeUpdateManyAndReturnArgs} args - Arguments to update many IndustryNodes.
     * @example
     * // Update many IndustryNodes
     * const industryNode = await prisma.industryNode.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more IndustryNodes and only return the `uid`
     * const industryNodeWithUidOnly = await prisma.industryNode.updateManyAndReturn({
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
    updateManyAndReturn<T extends IndustryNodeUpdateManyAndReturnArgs>(args: SelectSubset<T, IndustryNodeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IndustryNodePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one IndustryNode.
     * @param {IndustryNodeUpsertArgs} args - Arguments to update or create a IndustryNode.
     * @example
     * // Update or create a IndustryNode
     * const industryNode = await prisma.industryNode.upsert({
     *   create: {
     *     // ... data to create a IndustryNode
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the IndustryNode we want to update
     *   }
     * })
     */
    upsert<T extends IndustryNodeUpsertArgs>(args: SelectSubset<T, IndustryNodeUpsertArgs<ExtArgs>>): Prisma__IndustryNodeClient<$Result.GetResult<Prisma.$IndustryNodePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of IndustryNodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IndustryNodeCountArgs} args - Arguments to filter IndustryNodes to count.
     * @example
     * // Count the number of IndustryNodes
     * const count = await prisma.industryNode.count({
     *   where: {
     *     // ... the filter for the IndustryNodes we want to count
     *   }
     * })
    **/
    count<T extends IndustryNodeCountArgs>(
      args?: Subset<T, IndustryNodeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IndustryNodeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a IndustryNode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IndustryNodeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends IndustryNodeAggregateArgs>(args: Subset<T, IndustryNodeAggregateArgs>): Prisma.PrismaPromise<GetIndustryNodeAggregateType<T>>

    /**
     * Group by IndustryNode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IndustryNodeGroupByArgs} args - Group by arguments.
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
      T extends IndustryNodeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IndustryNodeGroupByArgs['orderBy'] }
        : { orderBy?: IndustryNodeGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, IndustryNodeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIndustryNodeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the IndustryNode model
   */
  readonly fields: IndustryNodeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for IndustryNode.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IndustryNodeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    bridges<T extends IndustryNode$bridgesArgs<ExtArgs> = {}>(args?: Subset<T, IndustryNode$bridgesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the IndustryNode model
   */
  interface IndustryNodeFieldRefs {
    readonly uid: FieldRef<"IndustryNode", 'String'>
    readonly parentUid: FieldRef<"IndustryNode", 'String'>
    readonly level: FieldRef<"IndustryNode", 'Int'>
    readonly slug: FieldRef<"IndustryNode", 'String'>
    readonly title: FieldRef<"IndustryNode", 'String'>
    readonly facetCode: FieldRef<"IndustryNode", 'String'>
    readonly complexityMultiplier: FieldRef<"IndustryNode", 'Float'>
    readonly checkRange: FieldRef<"IndustryNode", 'String'>
    readonly marginRange: FieldRef<"IndustryNode", 'String'>
    readonly peakSeason: FieldRef<"IndustryNode", 'String'>
    readonly complianceRules: FieldRef<"IndustryNode", 'String'>
    readonly mainPain: FieldRef<"IndustryNode", 'String'>
    readonly scopeOut: FieldRef<"IndustryNode", 'String'>
    readonly routingRule: FieldRef<"IndustryNode", 'String'>
    readonly entryBundles: FieldRef<"IndustryNode", 'String[]'>
    readonly aiHookTitle: FieldRef<"IndustryNode", 'String'>
    readonly qualifierQuestions: FieldRef<"IndustryNode", 'Json'>
    readonly createdAt: FieldRef<"IndustryNode", 'DateTime'>
    readonly updatedAt: FieldRef<"IndustryNode", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * IndustryNode findUnique
   */
  export type IndustryNodeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNode
     */
    select?: IndustryNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IndustryNode
     */
    omit?: IndustryNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IndustryNodeInclude<ExtArgs> | null
    /**
     * Filter, which IndustryNode to fetch.
     */
    where: IndustryNodeWhereUniqueInput
  }

  /**
   * IndustryNode findUniqueOrThrow
   */
  export type IndustryNodeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNode
     */
    select?: IndustryNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IndustryNode
     */
    omit?: IndustryNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IndustryNodeInclude<ExtArgs> | null
    /**
     * Filter, which IndustryNode to fetch.
     */
    where: IndustryNodeWhereUniqueInput
  }

  /**
   * IndustryNode findFirst
   */
  export type IndustryNodeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNode
     */
    select?: IndustryNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IndustryNode
     */
    omit?: IndustryNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IndustryNodeInclude<ExtArgs> | null
    /**
     * Filter, which IndustryNode to fetch.
     */
    where?: IndustryNodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IndustryNodes to fetch.
     */
    orderBy?: IndustryNodeOrderByWithRelationInput | IndustryNodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IndustryNodes.
     */
    cursor?: IndustryNodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IndustryNodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IndustryNodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IndustryNodes.
     */
    distinct?: IndustryNodeScalarFieldEnum | IndustryNodeScalarFieldEnum[]
  }

  /**
   * IndustryNode findFirstOrThrow
   */
  export type IndustryNodeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNode
     */
    select?: IndustryNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IndustryNode
     */
    omit?: IndustryNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IndustryNodeInclude<ExtArgs> | null
    /**
     * Filter, which IndustryNode to fetch.
     */
    where?: IndustryNodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IndustryNodes to fetch.
     */
    orderBy?: IndustryNodeOrderByWithRelationInput | IndustryNodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for IndustryNodes.
     */
    cursor?: IndustryNodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IndustryNodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IndustryNodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of IndustryNodes.
     */
    distinct?: IndustryNodeScalarFieldEnum | IndustryNodeScalarFieldEnum[]
  }

  /**
   * IndustryNode findMany
   */
  export type IndustryNodeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNode
     */
    select?: IndustryNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IndustryNode
     */
    omit?: IndustryNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IndustryNodeInclude<ExtArgs> | null
    /**
     * Filter, which IndustryNodes to fetch.
     */
    where?: IndustryNodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of IndustryNodes to fetch.
     */
    orderBy?: IndustryNodeOrderByWithRelationInput | IndustryNodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing IndustryNodes.
     */
    cursor?: IndustryNodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` IndustryNodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` IndustryNodes.
     */
    skip?: number
    distinct?: IndustryNodeScalarFieldEnum | IndustryNodeScalarFieldEnum[]
  }

  /**
   * IndustryNode create
   */
  export type IndustryNodeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNode
     */
    select?: IndustryNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IndustryNode
     */
    omit?: IndustryNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IndustryNodeInclude<ExtArgs> | null
    /**
     * The data needed to create a IndustryNode.
     */
    data: XOR<IndustryNodeCreateInput, IndustryNodeUncheckedCreateInput>
  }

  /**
   * IndustryNode createMany
   */
  export type IndustryNodeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many IndustryNodes.
     */
    data: IndustryNodeCreateManyInput | IndustryNodeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * IndustryNode createManyAndReturn
   */
  export type IndustryNodeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNode
     */
    select?: IndustryNodeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IndustryNode
     */
    omit?: IndustryNodeOmit<ExtArgs> | null
    /**
     * The data used to create many IndustryNodes.
     */
    data: IndustryNodeCreateManyInput | IndustryNodeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * IndustryNode update
   */
  export type IndustryNodeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNode
     */
    select?: IndustryNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IndustryNode
     */
    omit?: IndustryNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IndustryNodeInclude<ExtArgs> | null
    /**
     * The data needed to update a IndustryNode.
     */
    data: XOR<IndustryNodeUpdateInput, IndustryNodeUncheckedUpdateInput>
    /**
     * Choose, which IndustryNode to update.
     */
    where: IndustryNodeWhereUniqueInput
  }

  /**
   * IndustryNode updateMany
   */
  export type IndustryNodeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update IndustryNodes.
     */
    data: XOR<IndustryNodeUpdateManyMutationInput, IndustryNodeUncheckedUpdateManyInput>
    /**
     * Filter which IndustryNodes to update
     */
    where?: IndustryNodeWhereInput
    /**
     * Limit how many IndustryNodes to update.
     */
    limit?: number
  }

  /**
   * IndustryNode updateManyAndReturn
   */
  export type IndustryNodeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNode
     */
    select?: IndustryNodeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the IndustryNode
     */
    omit?: IndustryNodeOmit<ExtArgs> | null
    /**
     * The data used to update IndustryNodes.
     */
    data: XOR<IndustryNodeUpdateManyMutationInput, IndustryNodeUncheckedUpdateManyInput>
    /**
     * Filter which IndustryNodes to update
     */
    where?: IndustryNodeWhereInput
    /**
     * Limit how many IndustryNodes to update.
     */
    limit?: number
  }

  /**
   * IndustryNode upsert
   */
  export type IndustryNodeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNode
     */
    select?: IndustryNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IndustryNode
     */
    omit?: IndustryNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IndustryNodeInclude<ExtArgs> | null
    /**
     * The filter to search for the IndustryNode to update in case it exists.
     */
    where: IndustryNodeWhereUniqueInput
    /**
     * In case the IndustryNode found by the `where` argument doesn't exist, create a new IndustryNode with this data.
     */
    create: XOR<IndustryNodeCreateInput, IndustryNodeUncheckedCreateInput>
    /**
     * In case the IndustryNode was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IndustryNodeUpdateInput, IndustryNodeUncheckedUpdateInput>
  }

  /**
   * IndustryNode delete
   */
  export type IndustryNodeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNode
     */
    select?: IndustryNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IndustryNode
     */
    omit?: IndustryNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IndustryNodeInclude<ExtArgs> | null
    /**
     * Filter which IndustryNode to delete.
     */
    where: IndustryNodeWhereUniqueInput
  }

  /**
   * IndustryNode deleteMany
   */
  export type IndustryNodeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which IndustryNodes to delete
     */
    where?: IndustryNodeWhereInput
    /**
     * Limit how many IndustryNodes to delete.
     */
    limit?: number
  }

  /**
   * IndustryNode.bridges
   */
  export type IndustryNode$bridgesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
    where?: NicheSolutionBridgeWhereInput
    orderBy?: NicheSolutionBridgeOrderByWithRelationInput | NicheSolutionBridgeOrderByWithRelationInput[]
    cursor?: NicheSolutionBridgeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NicheSolutionBridgeScalarFieldEnum | NicheSolutionBridgeScalarFieldEnum[]
  }

  /**
   * IndustryNode without action
   */
  export type IndustryNodeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndustryNode
     */
    select?: IndustryNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the IndustryNode
     */
    omit?: IndustryNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IndustryNodeInclude<ExtArgs> | null
  }


  /**
   * Model NicheSolutionBridge
   */

  export type AggregateNicheSolutionBridge = {
    _count: NicheSolutionBridgeCountAggregateOutputType | null
    _avg: NicheSolutionBridgeAvgAggregateOutputType | null
    _sum: NicheSolutionBridgeSumAggregateOutputType | null
    _min: NicheSolutionBridgeMinAggregateOutputType | null
    _max: NicheSolutionBridgeMaxAggregateOutputType | null
  }

  export type NicheSolutionBridgeAvgAggregateOutputType = {
    rolloutBatch: number | null
  }

  export type NicheSolutionBridgeSumAggregateOutputType = {
    rolloutBatch: number | null
  }

  export type NicheSolutionBridgeMinAggregateOutputType = {
    id: string | null
    industryUid: string | null
    bundleUid: string | null
    serviceUid: string | null
    staticH1: string | null
    directAnswerBlock: string | null
    complianceChecked: boolean | null
    indexStatus: $Enums.IndexStatus | null
    rolloutBatch: number | null
    publishedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type NicheSolutionBridgeMaxAggregateOutputType = {
    id: string | null
    industryUid: string | null
    bundleUid: string | null
    serviceUid: string | null
    staticH1: string | null
    directAnswerBlock: string | null
    complianceChecked: boolean | null
    indexStatus: $Enums.IndexStatus | null
    rolloutBatch: number | null
    publishedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type NicheSolutionBridgeCountAggregateOutputType = {
    id: number
    industryUid: number
    bundleUid: number
    serviceUid: number
    staticH1: number
    directAnswerBlock: number
    faqJson: number
    complianceChecked: number
    indexStatus: number
    rolloutBatch: number
    publishedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type NicheSolutionBridgeAvgAggregateInputType = {
    rolloutBatch?: true
  }

  export type NicheSolutionBridgeSumAggregateInputType = {
    rolloutBatch?: true
  }

  export type NicheSolutionBridgeMinAggregateInputType = {
    id?: true
    industryUid?: true
    bundleUid?: true
    serviceUid?: true
    staticH1?: true
    directAnswerBlock?: true
    complianceChecked?: true
    indexStatus?: true
    rolloutBatch?: true
    publishedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type NicheSolutionBridgeMaxAggregateInputType = {
    id?: true
    industryUid?: true
    bundleUid?: true
    serviceUid?: true
    staticH1?: true
    directAnswerBlock?: true
    complianceChecked?: true
    indexStatus?: true
    rolloutBatch?: true
    publishedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type NicheSolutionBridgeCountAggregateInputType = {
    id?: true
    industryUid?: true
    bundleUid?: true
    serviceUid?: true
    staticH1?: true
    directAnswerBlock?: true
    faqJson?: true
    complianceChecked?: true
    indexStatus?: true
    rolloutBatch?: true
    publishedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type NicheSolutionBridgeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NicheSolutionBridge to aggregate.
     */
    where?: NicheSolutionBridgeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NicheSolutionBridges to fetch.
     */
    orderBy?: NicheSolutionBridgeOrderByWithRelationInput | NicheSolutionBridgeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NicheSolutionBridgeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NicheSolutionBridges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NicheSolutionBridges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned NicheSolutionBridges
    **/
    _count?: true | NicheSolutionBridgeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NicheSolutionBridgeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NicheSolutionBridgeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NicheSolutionBridgeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NicheSolutionBridgeMaxAggregateInputType
  }

  export type GetNicheSolutionBridgeAggregateType<T extends NicheSolutionBridgeAggregateArgs> = {
        [P in keyof T & keyof AggregateNicheSolutionBridge]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNicheSolutionBridge[P]>
      : GetScalarType<T[P], AggregateNicheSolutionBridge[P]>
  }




  export type NicheSolutionBridgeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NicheSolutionBridgeWhereInput
    orderBy?: NicheSolutionBridgeOrderByWithAggregationInput | NicheSolutionBridgeOrderByWithAggregationInput[]
    by: NicheSolutionBridgeScalarFieldEnum[] | NicheSolutionBridgeScalarFieldEnum
    having?: NicheSolutionBridgeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NicheSolutionBridgeCountAggregateInputType | true
    _avg?: NicheSolutionBridgeAvgAggregateInputType
    _sum?: NicheSolutionBridgeSumAggregateInputType
    _min?: NicheSolutionBridgeMinAggregateInputType
    _max?: NicheSolutionBridgeMaxAggregateInputType
  }

  export type NicheSolutionBridgeGroupByOutputType = {
    id: string
    industryUid: string
    bundleUid: string | null
    serviceUid: string | null
    staticH1: string
    directAnswerBlock: string
    faqJson: JsonValue | null
    complianceChecked: boolean
    indexStatus: $Enums.IndexStatus
    rolloutBatch: number
    publishedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: NicheSolutionBridgeCountAggregateOutputType | null
    _avg: NicheSolutionBridgeAvgAggregateOutputType | null
    _sum: NicheSolutionBridgeSumAggregateOutputType | null
    _min: NicheSolutionBridgeMinAggregateOutputType | null
    _max: NicheSolutionBridgeMaxAggregateOutputType | null
  }

  type GetNicheSolutionBridgeGroupByPayload<T extends NicheSolutionBridgeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NicheSolutionBridgeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NicheSolutionBridgeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NicheSolutionBridgeGroupByOutputType[P]>
            : GetScalarType<T[P], NicheSolutionBridgeGroupByOutputType[P]>
        }
      >
    >


  export type NicheSolutionBridgeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    industryUid?: boolean
    bundleUid?: boolean
    serviceUid?: boolean
    staticH1?: boolean
    directAnswerBlock?: boolean
    faqJson?: boolean
    complianceChecked?: boolean
    indexStatus?: boolean
    rolloutBatch?: boolean
    publishedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    industry?: boolean | IndustryNodeDefaultArgs<ExtArgs>
    bundle?: boolean | NicheSolutionBridge$bundleArgs<ExtArgs>
    service?: boolean | NicheSolutionBridge$serviceArgs<ExtArgs>
  }, ExtArgs["result"]["nicheSolutionBridge"]>

  export type NicheSolutionBridgeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    industryUid?: boolean
    bundleUid?: boolean
    serviceUid?: boolean
    staticH1?: boolean
    directAnswerBlock?: boolean
    faqJson?: boolean
    complianceChecked?: boolean
    indexStatus?: boolean
    rolloutBatch?: boolean
    publishedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    industry?: boolean | IndustryNodeDefaultArgs<ExtArgs>
    bundle?: boolean | NicheSolutionBridge$bundleArgs<ExtArgs>
    service?: boolean | NicheSolutionBridge$serviceArgs<ExtArgs>
  }, ExtArgs["result"]["nicheSolutionBridge"]>

  export type NicheSolutionBridgeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    industryUid?: boolean
    bundleUid?: boolean
    serviceUid?: boolean
    staticH1?: boolean
    directAnswerBlock?: boolean
    faqJson?: boolean
    complianceChecked?: boolean
    indexStatus?: boolean
    rolloutBatch?: boolean
    publishedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    industry?: boolean | IndustryNodeDefaultArgs<ExtArgs>
    bundle?: boolean | NicheSolutionBridge$bundleArgs<ExtArgs>
    service?: boolean | NicheSolutionBridge$serviceArgs<ExtArgs>
  }, ExtArgs["result"]["nicheSolutionBridge"]>

  export type NicheSolutionBridgeSelectScalar = {
    id?: boolean
    industryUid?: boolean
    bundleUid?: boolean
    serviceUid?: boolean
    staticH1?: boolean
    directAnswerBlock?: boolean
    faqJson?: boolean
    complianceChecked?: boolean
    indexStatus?: boolean
    rolloutBatch?: boolean
    publishedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type NicheSolutionBridgeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "industryUid" | "bundleUid" | "serviceUid" | "staticH1" | "directAnswerBlock" | "faqJson" | "complianceChecked" | "indexStatus" | "rolloutBatch" | "publishedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["nicheSolutionBridge"]>
  export type NicheSolutionBridgeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    industry?: boolean | IndustryNodeDefaultArgs<ExtArgs>
    bundle?: boolean | NicheSolutionBridge$bundleArgs<ExtArgs>
    service?: boolean | NicheSolutionBridge$serviceArgs<ExtArgs>
  }
  export type NicheSolutionBridgeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    industry?: boolean | IndustryNodeDefaultArgs<ExtArgs>
    bundle?: boolean | NicheSolutionBridge$bundleArgs<ExtArgs>
    service?: boolean | NicheSolutionBridge$serviceArgs<ExtArgs>
  }
  export type NicheSolutionBridgeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    industry?: boolean | IndustryNodeDefaultArgs<ExtArgs>
    bundle?: boolean | NicheSolutionBridge$bundleArgs<ExtArgs>
    service?: boolean | NicheSolutionBridge$serviceArgs<ExtArgs>
  }

  export type $NicheSolutionBridgePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "NicheSolutionBridge"
    objects: {
      industry: Prisma.$IndustryNodePayload<ExtArgs>
      bundle: Prisma.$BundlePayload<ExtArgs> | null
      service: Prisma.$TaxonomyNodePayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      industryUid: string
      bundleUid: string | null
      serviceUid: string | null
      staticH1: string
      directAnswerBlock: string
      faqJson: Prisma.JsonValue | null
      complianceChecked: boolean
      indexStatus: $Enums.IndexStatus
      rolloutBatch: number
      publishedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["nicheSolutionBridge"]>
    composites: {}
  }

  type NicheSolutionBridgeGetPayload<S extends boolean | null | undefined | NicheSolutionBridgeDefaultArgs> = $Result.GetResult<Prisma.$NicheSolutionBridgePayload, S>

  type NicheSolutionBridgeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NicheSolutionBridgeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NicheSolutionBridgeCountAggregateInputType | true
    }

  export interface NicheSolutionBridgeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['NicheSolutionBridge'], meta: { name: 'NicheSolutionBridge' } }
    /**
     * Find zero or one NicheSolutionBridge that matches the filter.
     * @param {NicheSolutionBridgeFindUniqueArgs} args - Arguments to find a NicheSolutionBridge
     * @example
     * // Get one NicheSolutionBridge
     * const nicheSolutionBridge = await prisma.nicheSolutionBridge.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NicheSolutionBridgeFindUniqueArgs>(args: SelectSubset<T, NicheSolutionBridgeFindUniqueArgs<ExtArgs>>): Prisma__NicheSolutionBridgeClient<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one NicheSolutionBridge that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NicheSolutionBridgeFindUniqueOrThrowArgs} args - Arguments to find a NicheSolutionBridge
     * @example
     * // Get one NicheSolutionBridge
     * const nicheSolutionBridge = await prisma.nicheSolutionBridge.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NicheSolutionBridgeFindUniqueOrThrowArgs>(args: SelectSubset<T, NicheSolutionBridgeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NicheSolutionBridgeClient<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NicheSolutionBridge that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NicheSolutionBridgeFindFirstArgs} args - Arguments to find a NicheSolutionBridge
     * @example
     * // Get one NicheSolutionBridge
     * const nicheSolutionBridge = await prisma.nicheSolutionBridge.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NicheSolutionBridgeFindFirstArgs>(args?: SelectSubset<T, NicheSolutionBridgeFindFirstArgs<ExtArgs>>): Prisma__NicheSolutionBridgeClient<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NicheSolutionBridge that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NicheSolutionBridgeFindFirstOrThrowArgs} args - Arguments to find a NicheSolutionBridge
     * @example
     * // Get one NicheSolutionBridge
     * const nicheSolutionBridge = await prisma.nicheSolutionBridge.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NicheSolutionBridgeFindFirstOrThrowArgs>(args?: SelectSubset<T, NicheSolutionBridgeFindFirstOrThrowArgs<ExtArgs>>): Prisma__NicheSolutionBridgeClient<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NicheSolutionBridges that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NicheSolutionBridgeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NicheSolutionBridges
     * const nicheSolutionBridges = await prisma.nicheSolutionBridge.findMany()
     * 
     * // Get first 10 NicheSolutionBridges
     * const nicheSolutionBridges = await prisma.nicheSolutionBridge.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const nicheSolutionBridgeWithIdOnly = await prisma.nicheSolutionBridge.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NicheSolutionBridgeFindManyArgs>(args?: SelectSubset<T, NicheSolutionBridgeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a NicheSolutionBridge.
     * @param {NicheSolutionBridgeCreateArgs} args - Arguments to create a NicheSolutionBridge.
     * @example
     * // Create one NicheSolutionBridge
     * const NicheSolutionBridge = await prisma.nicheSolutionBridge.create({
     *   data: {
     *     // ... data to create a NicheSolutionBridge
     *   }
     * })
     * 
     */
    create<T extends NicheSolutionBridgeCreateArgs>(args: SelectSubset<T, NicheSolutionBridgeCreateArgs<ExtArgs>>): Prisma__NicheSolutionBridgeClient<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many NicheSolutionBridges.
     * @param {NicheSolutionBridgeCreateManyArgs} args - Arguments to create many NicheSolutionBridges.
     * @example
     * // Create many NicheSolutionBridges
     * const nicheSolutionBridge = await prisma.nicheSolutionBridge.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NicheSolutionBridgeCreateManyArgs>(args?: SelectSubset<T, NicheSolutionBridgeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many NicheSolutionBridges and returns the data saved in the database.
     * @param {NicheSolutionBridgeCreateManyAndReturnArgs} args - Arguments to create many NicheSolutionBridges.
     * @example
     * // Create many NicheSolutionBridges
     * const nicheSolutionBridge = await prisma.nicheSolutionBridge.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many NicheSolutionBridges and only return the `id`
     * const nicheSolutionBridgeWithIdOnly = await prisma.nicheSolutionBridge.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NicheSolutionBridgeCreateManyAndReturnArgs>(args?: SelectSubset<T, NicheSolutionBridgeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a NicheSolutionBridge.
     * @param {NicheSolutionBridgeDeleteArgs} args - Arguments to delete one NicheSolutionBridge.
     * @example
     * // Delete one NicheSolutionBridge
     * const NicheSolutionBridge = await prisma.nicheSolutionBridge.delete({
     *   where: {
     *     // ... filter to delete one NicheSolutionBridge
     *   }
     * })
     * 
     */
    delete<T extends NicheSolutionBridgeDeleteArgs>(args: SelectSubset<T, NicheSolutionBridgeDeleteArgs<ExtArgs>>): Prisma__NicheSolutionBridgeClient<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one NicheSolutionBridge.
     * @param {NicheSolutionBridgeUpdateArgs} args - Arguments to update one NicheSolutionBridge.
     * @example
     * // Update one NicheSolutionBridge
     * const nicheSolutionBridge = await prisma.nicheSolutionBridge.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NicheSolutionBridgeUpdateArgs>(args: SelectSubset<T, NicheSolutionBridgeUpdateArgs<ExtArgs>>): Prisma__NicheSolutionBridgeClient<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more NicheSolutionBridges.
     * @param {NicheSolutionBridgeDeleteManyArgs} args - Arguments to filter NicheSolutionBridges to delete.
     * @example
     * // Delete a few NicheSolutionBridges
     * const { count } = await prisma.nicheSolutionBridge.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NicheSolutionBridgeDeleteManyArgs>(args?: SelectSubset<T, NicheSolutionBridgeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NicheSolutionBridges.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NicheSolutionBridgeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NicheSolutionBridges
     * const nicheSolutionBridge = await prisma.nicheSolutionBridge.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NicheSolutionBridgeUpdateManyArgs>(args: SelectSubset<T, NicheSolutionBridgeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NicheSolutionBridges and returns the data updated in the database.
     * @param {NicheSolutionBridgeUpdateManyAndReturnArgs} args - Arguments to update many NicheSolutionBridges.
     * @example
     * // Update many NicheSolutionBridges
     * const nicheSolutionBridge = await prisma.nicheSolutionBridge.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more NicheSolutionBridges and only return the `id`
     * const nicheSolutionBridgeWithIdOnly = await prisma.nicheSolutionBridge.updateManyAndReturn({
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
    updateManyAndReturn<T extends NicheSolutionBridgeUpdateManyAndReturnArgs>(args: SelectSubset<T, NicheSolutionBridgeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one NicheSolutionBridge.
     * @param {NicheSolutionBridgeUpsertArgs} args - Arguments to update or create a NicheSolutionBridge.
     * @example
     * // Update or create a NicheSolutionBridge
     * const nicheSolutionBridge = await prisma.nicheSolutionBridge.upsert({
     *   create: {
     *     // ... data to create a NicheSolutionBridge
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NicheSolutionBridge we want to update
     *   }
     * })
     */
    upsert<T extends NicheSolutionBridgeUpsertArgs>(args: SelectSubset<T, NicheSolutionBridgeUpsertArgs<ExtArgs>>): Prisma__NicheSolutionBridgeClient<$Result.GetResult<Prisma.$NicheSolutionBridgePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of NicheSolutionBridges.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NicheSolutionBridgeCountArgs} args - Arguments to filter NicheSolutionBridges to count.
     * @example
     * // Count the number of NicheSolutionBridges
     * const count = await prisma.nicheSolutionBridge.count({
     *   where: {
     *     // ... the filter for the NicheSolutionBridges we want to count
     *   }
     * })
    **/
    count<T extends NicheSolutionBridgeCountArgs>(
      args?: Subset<T, NicheSolutionBridgeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NicheSolutionBridgeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a NicheSolutionBridge.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NicheSolutionBridgeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends NicheSolutionBridgeAggregateArgs>(args: Subset<T, NicheSolutionBridgeAggregateArgs>): Prisma.PrismaPromise<GetNicheSolutionBridgeAggregateType<T>>

    /**
     * Group by NicheSolutionBridge.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NicheSolutionBridgeGroupByArgs} args - Group by arguments.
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
      T extends NicheSolutionBridgeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NicheSolutionBridgeGroupByArgs['orderBy'] }
        : { orderBy?: NicheSolutionBridgeGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, NicheSolutionBridgeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNicheSolutionBridgeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the NicheSolutionBridge model
   */
  readonly fields: NicheSolutionBridgeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for NicheSolutionBridge.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NicheSolutionBridgeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    industry<T extends IndustryNodeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, IndustryNodeDefaultArgs<ExtArgs>>): Prisma__IndustryNodeClient<$Result.GetResult<Prisma.$IndustryNodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    bundle<T extends NicheSolutionBridge$bundleArgs<ExtArgs> = {}>(args?: Subset<T, NicheSolutionBridge$bundleArgs<ExtArgs>>): Prisma__BundleClient<$Result.GetResult<Prisma.$BundlePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    service<T extends NicheSolutionBridge$serviceArgs<ExtArgs> = {}>(args?: Subset<T, NicheSolutionBridge$serviceArgs<ExtArgs>>): Prisma__TaxonomyNodeClient<$Result.GetResult<Prisma.$TaxonomyNodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the NicheSolutionBridge model
   */
  interface NicheSolutionBridgeFieldRefs {
    readonly id: FieldRef<"NicheSolutionBridge", 'String'>
    readonly industryUid: FieldRef<"NicheSolutionBridge", 'String'>
    readonly bundleUid: FieldRef<"NicheSolutionBridge", 'String'>
    readonly serviceUid: FieldRef<"NicheSolutionBridge", 'String'>
    readonly staticH1: FieldRef<"NicheSolutionBridge", 'String'>
    readonly directAnswerBlock: FieldRef<"NicheSolutionBridge", 'String'>
    readonly faqJson: FieldRef<"NicheSolutionBridge", 'Json'>
    readonly complianceChecked: FieldRef<"NicheSolutionBridge", 'Boolean'>
    readonly indexStatus: FieldRef<"NicheSolutionBridge", 'IndexStatus'>
    readonly rolloutBatch: FieldRef<"NicheSolutionBridge", 'Int'>
    readonly publishedAt: FieldRef<"NicheSolutionBridge", 'DateTime'>
    readonly createdAt: FieldRef<"NicheSolutionBridge", 'DateTime'>
    readonly updatedAt: FieldRef<"NicheSolutionBridge", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * NicheSolutionBridge findUnique
   */
  export type NicheSolutionBridgeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
    /**
     * Filter, which NicheSolutionBridge to fetch.
     */
    where: NicheSolutionBridgeWhereUniqueInput
  }

  /**
   * NicheSolutionBridge findUniqueOrThrow
   */
  export type NicheSolutionBridgeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
    /**
     * Filter, which NicheSolutionBridge to fetch.
     */
    where: NicheSolutionBridgeWhereUniqueInput
  }

  /**
   * NicheSolutionBridge findFirst
   */
  export type NicheSolutionBridgeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
    /**
     * Filter, which NicheSolutionBridge to fetch.
     */
    where?: NicheSolutionBridgeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NicheSolutionBridges to fetch.
     */
    orderBy?: NicheSolutionBridgeOrderByWithRelationInput | NicheSolutionBridgeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NicheSolutionBridges.
     */
    cursor?: NicheSolutionBridgeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NicheSolutionBridges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NicheSolutionBridges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NicheSolutionBridges.
     */
    distinct?: NicheSolutionBridgeScalarFieldEnum | NicheSolutionBridgeScalarFieldEnum[]
  }

  /**
   * NicheSolutionBridge findFirstOrThrow
   */
  export type NicheSolutionBridgeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
    /**
     * Filter, which NicheSolutionBridge to fetch.
     */
    where?: NicheSolutionBridgeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NicheSolutionBridges to fetch.
     */
    orderBy?: NicheSolutionBridgeOrderByWithRelationInput | NicheSolutionBridgeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NicheSolutionBridges.
     */
    cursor?: NicheSolutionBridgeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NicheSolutionBridges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NicheSolutionBridges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NicheSolutionBridges.
     */
    distinct?: NicheSolutionBridgeScalarFieldEnum | NicheSolutionBridgeScalarFieldEnum[]
  }

  /**
   * NicheSolutionBridge findMany
   */
  export type NicheSolutionBridgeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
    /**
     * Filter, which NicheSolutionBridges to fetch.
     */
    where?: NicheSolutionBridgeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NicheSolutionBridges to fetch.
     */
    orderBy?: NicheSolutionBridgeOrderByWithRelationInput | NicheSolutionBridgeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing NicheSolutionBridges.
     */
    cursor?: NicheSolutionBridgeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NicheSolutionBridges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NicheSolutionBridges.
     */
    skip?: number
    distinct?: NicheSolutionBridgeScalarFieldEnum | NicheSolutionBridgeScalarFieldEnum[]
  }

  /**
   * NicheSolutionBridge create
   */
  export type NicheSolutionBridgeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
    /**
     * The data needed to create a NicheSolutionBridge.
     */
    data: XOR<NicheSolutionBridgeCreateInput, NicheSolutionBridgeUncheckedCreateInput>
  }

  /**
   * NicheSolutionBridge createMany
   */
  export type NicheSolutionBridgeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many NicheSolutionBridges.
     */
    data: NicheSolutionBridgeCreateManyInput | NicheSolutionBridgeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NicheSolutionBridge createManyAndReturn
   */
  export type NicheSolutionBridgeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * The data used to create many NicheSolutionBridges.
     */
    data: NicheSolutionBridgeCreateManyInput | NicheSolutionBridgeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * NicheSolutionBridge update
   */
  export type NicheSolutionBridgeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
    /**
     * The data needed to update a NicheSolutionBridge.
     */
    data: XOR<NicheSolutionBridgeUpdateInput, NicheSolutionBridgeUncheckedUpdateInput>
    /**
     * Choose, which NicheSolutionBridge to update.
     */
    where: NicheSolutionBridgeWhereUniqueInput
  }

  /**
   * NicheSolutionBridge updateMany
   */
  export type NicheSolutionBridgeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update NicheSolutionBridges.
     */
    data: XOR<NicheSolutionBridgeUpdateManyMutationInput, NicheSolutionBridgeUncheckedUpdateManyInput>
    /**
     * Filter which NicheSolutionBridges to update
     */
    where?: NicheSolutionBridgeWhereInput
    /**
     * Limit how many NicheSolutionBridges to update.
     */
    limit?: number
  }

  /**
   * NicheSolutionBridge updateManyAndReturn
   */
  export type NicheSolutionBridgeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * The data used to update NicheSolutionBridges.
     */
    data: XOR<NicheSolutionBridgeUpdateManyMutationInput, NicheSolutionBridgeUncheckedUpdateManyInput>
    /**
     * Filter which NicheSolutionBridges to update
     */
    where?: NicheSolutionBridgeWhereInput
    /**
     * Limit how many NicheSolutionBridges to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * NicheSolutionBridge upsert
   */
  export type NicheSolutionBridgeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
    /**
     * The filter to search for the NicheSolutionBridge to update in case it exists.
     */
    where: NicheSolutionBridgeWhereUniqueInput
    /**
     * In case the NicheSolutionBridge found by the `where` argument doesn't exist, create a new NicheSolutionBridge with this data.
     */
    create: XOR<NicheSolutionBridgeCreateInput, NicheSolutionBridgeUncheckedCreateInput>
    /**
     * In case the NicheSolutionBridge was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NicheSolutionBridgeUpdateInput, NicheSolutionBridgeUncheckedUpdateInput>
  }

  /**
   * NicheSolutionBridge delete
   */
  export type NicheSolutionBridgeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
    /**
     * Filter which NicheSolutionBridge to delete.
     */
    where: NicheSolutionBridgeWhereUniqueInput
  }

  /**
   * NicheSolutionBridge deleteMany
   */
  export type NicheSolutionBridgeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NicheSolutionBridges to delete
     */
    where?: NicheSolutionBridgeWhereInput
    /**
     * Limit how many NicheSolutionBridges to delete.
     */
    limit?: number
  }

  /**
   * NicheSolutionBridge.bundle
   */
  export type NicheSolutionBridge$bundleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bundle
     */
    select?: BundleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bundle
     */
    omit?: BundleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BundleInclude<ExtArgs> | null
    where?: BundleWhereInput
  }

  /**
   * NicheSolutionBridge.service
   */
  export type NicheSolutionBridge$serviceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyNode
     */
    select?: TaxonomyNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TaxonomyNode
     */
    omit?: TaxonomyNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyNodeInclude<ExtArgs> | null
    where?: TaxonomyNodeWhereInput
  }

  /**
   * NicheSolutionBridge without action
   */
  export type NicheSolutionBridgeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NicheSolutionBridge
     */
    select?: NicheSolutionBridgeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NicheSolutionBridge
     */
    omit?: NicheSolutionBridgeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NicheSolutionBridgeInclude<ExtArgs> | null
  }


  /**
   * Model Order
   */

  export type AggregateOrder = {
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  export type OrderAvgAggregateOutputType = {
    totalAmountRub: number | null
  }

  export type OrderSumAggregateOutputType = {
    totalAmountRub: number | null
  }

  export type OrderMinAggregateOutputType = {
    id: string | null
    userId: string | null
    clientName: string | null
    clientPhone: string | null
    clientEmail: string | null
    scaleTier: $Enums.ScaleTier | null
    infraStage: $Enums.InfraStage | null
    industryUid: string | null
    totalAmountRub: number | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrderMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    clientName: string | null
    clientPhone: string | null
    clientEmail: string | null
    scaleTier: $Enums.ScaleTier | null
    infraStage: $Enums.InfraStage | null
    industryUid: string | null
    totalAmountRub: number | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrderCountAggregateOutputType = {
    id: number
    userId: number
    clientName: number
    clientPhone: number
    clientEmail: number
    scaleTier: number
    infraStage: number
    industryUid: number
    itemsJson: number
    totalAmountRub: number
    attributionJson: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OrderAvgAggregateInputType = {
    totalAmountRub?: true
  }

  export type OrderSumAggregateInputType = {
    totalAmountRub?: true
  }

  export type OrderMinAggregateInputType = {
    id?: true
    userId?: true
    clientName?: true
    clientPhone?: true
    clientEmail?: true
    scaleTier?: true
    infraStage?: true
    industryUid?: true
    totalAmountRub?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrderMaxAggregateInputType = {
    id?: true
    userId?: true
    clientName?: true
    clientPhone?: true
    clientEmail?: true
    scaleTier?: true
    infraStage?: true
    industryUid?: true
    totalAmountRub?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrderCountAggregateInputType = {
    id?: true
    userId?: true
    clientName?: true
    clientPhone?: true
    clientEmail?: true
    scaleTier?: true
    infraStage?: true
    industryUid?: true
    itemsJson?: true
    totalAmountRub?: true
    attributionJson?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Order to aggregate.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Orders
    **/
    _count?: true | OrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderMaxAggregateInputType
  }

  export type GetOrderAggregateType<T extends OrderAggregateArgs> = {
        [P in keyof T & keyof AggregateOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrder[P]>
      : GetScalarType<T[P], AggregateOrder[P]>
  }




  export type OrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithAggregationInput | OrderOrderByWithAggregationInput[]
    by: OrderScalarFieldEnum[] | OrderScalarFieldEnum
    having?: OrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderCountAggregateInputType | true
    _avg?: OrderAvgAggregateInputType
    _sum?: OrderSumAggregateInputType
    _min?: OrderMinAggregateInputType
    _max?: OrderMaxAggregateInputType
  }

  export type OrderGroupByOutputType = {
    id: string
    userId: string | null
    clientName: string | null
    clientPhone: string
    clientEmail: string | null
    scaleTier: $Enums.ScaleTier
    infraStage: $Enums.InfraStage
    industryUid: string | null
    itemsJson: JsonValue
    totalAmountRub: number
    attributionJson: JsonValue | null
    status: string
    createdAt: Date
    updatedAt: Date
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  type GetOrderGroupByPayload<T extends OrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderGroupByOutputType[P]>
            : GetScalarType<T[P], OrderGroupByOutputType[P]>
        }
      >
    >


  export type OrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    clientName?: boolean
    clientPhone?: boolean
    clientEmail?: boolean
    scaleTier?: boolean
    infraStage?: boolean
    industryUid?: boolean
    itemsJson?: boolean
    totalAmountRub?: boolean
    attributionJson?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | Order$userArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    clientName?: boolean
    clientPhone?: boolean
    clientEmail?: boolean
    scaleTier?: boolean
    infraStage?: boolean
    industryUid?: boolean
    itemsJson?: boolean
    totalAmountRub?: boolean
    attributionJson?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | Order$userArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    clientName?: boolean
    clientPhone?: boolean
    clientEmail?: boolean
    scaleTier?: boolean
    infraStage?: boolean
    industryUid?: boolean
    itemsJson?: boolean
    totalAmountRub?: boolean
    attributionJson?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | Order$userArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectScalar = {
    id?: boolean
    userId?: boolean
    clientName?: boolean
    clientPhone?: boolean
    clientEmail?: boolean
    scaleTier?: boolean
    infraStage?: boolean
    industryUid?: boolean
    itemsJson?: boolean
    totalAmountRub?: boolean
    attributionJson?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type OrderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "clientName" | "clientPhone" | "clientEmail" | "scaleTier" | "infraStage" | "industryUid" | "itemsJson" | "totalAmountRub" | "attributionJson" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["order"]>
  export type OrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | Order$userArgs<ExtArgs>
  }
  export type OrderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | Order$userArgs<ExtArgs>
  }
  export type OrderIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | Order$userArgs<ExtArgs>
  }

  export type $OrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Order"
    objects: {
      user: Prisma.$UserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string | null
      clientName: string | null
      clientPhone: string
      clientEmail: string | null
      scaleTier: $Enums.ScaleTier
      infraStage: $Enums.InfraStage
      industryUid: string | null
      itemsJson: Prisma.JsonValue
      totalAmountRub: number
      attributionJson: Prisma.JsonValue | null
      status: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["order"]>
    composites: {}
  }

  type OrderGetPayload<S extends boolean | null | undefined | OrderDefaultArgs> = $Result.GetResult<Prisma.$OrderPayload, S>

  type OrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderCountAggregateInputType | true
    }

  export interface OrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Order'], meta: { name: 'Order' } }
    /**
     * Find zero or one Order that matches the filter.
     * @param {OrderFindUniqueArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderFindUniqueArgs>(args: SelectSubset<T, OrderFindUniqueArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Order that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderFindUniqueOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderFindFirstArgs>(args?: SelectSubset<T, OrderFindFirstArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orders
     * const orders = await prisma.order.findMany()
     * 
     * // Get first 10 Orders
     * const orders = await prisma.order.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderWithIdOnly = await prisma.order.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderFindManyArgs>(args?: SelectSubset<T, OrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Order.
     * @param {OrderCreateArgs} args - Arguments to create a Order.
     * @example
     * // Create one Order
     * const Order = await prisma.order.create({
     *   data: {
     *     // ... data to create a Order
     *   }
     * })
     * 
     */
    create<T extends OrderCreateArgs>(args: SelectSubset<T, OrderCreateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Orders.
     * @param {OrderCreateManyArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderCreateManyArgs>(args?: SelectSubset<T, OrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Orders and returns the data saved in the database.
     * @param {OrderCreateManyAndReturnArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Order.
     * @param {OrderDeleteArgs} args - Arguments to delete one Order.
     * @example
     * // Delete one Order
     * const Order = await prisma.order.delete({
     *   where: {
     *     // ... filter to delete one Order
     *   }
     * })
     * 
     */
    delete<T extends OrderDeleteArgs>(args: SelectSubset<T, OrderDeleteArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Order.
     * @param {OrderUpdateArgs} args - Arguments to update one Order.
     * @example
     * // Update one Order
     * const order = await prisma.order.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderUpdateArgs>(args: SelectSubset<T, OrderUpdateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Orders.
     * @param {OrderDeleteManyArgs} args - Arguments to filter Orders to delete.
     * @example
     * // Delete a few Orders
     * const { count } = await prisma.order.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderDeleteManyArgs>(args?: SelectSubset<T, OrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderUpdateManyArgs>(args: SelectSubset<T, OrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders and returns the data updated in the database.
     * @param {OrderUpdateManyAndReturnArgs} args - Arguments to update many Orders.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.updateManyAndReturn({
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
    updateManyAndReturn<T extends OrderUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Order.
     * @param {OrderUpsertArgs} args - Arguments to update or create a Order.
     * @example
     * // Update or create a Order
     * const order = await prisma.order.upsert({
     *   create: {
     *     // ... data to create a Order
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Order we want to update
     *   }
     * })
     */
    upsert<T extends OrderUpsertArgs>(args: SelectSubset<T, OrderUpsertArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderCountArgs} args - Arguments to filter Orders to count.
     * @example
     * // Count the number of Orders
     * const count = await prisma.order.count({
     *   where: {
     *     // ... the filter for the Orders we want to count
     *   }
     * })
    **/
    count<T extends OrderCountArgs>(
      args?: Subset<T, OrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OrderAggregateArgs>(args: Subset<T, OrderAggregateArgs>): Prisma.PrismaPromise<GetOrderAggregateType<T>>

    /**
     * Group by Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderGroupByArgs} args - Group by arguments.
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
      T extends OrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderGroupByArgs['orderBy'] }
        : { orderBy?: OrderGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Order model
   */
  readonly fields: OrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Order.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends Order$userArgs<ExtArgs> = {}>(args?: Subset<T, Order$userArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Order model
   */
  interface OrderFieldRefs {
    readonly id: FieldRef<"Order", 'String'>
    readonly userId: FieldRef<"Order", 'String'>
    readonly clientName: FieldRef<"Order", 'String'>
    readonly clientPhone: FieldRef<"Order", 'String'>
    readonly clientEmail: FieldRef<"Order", 'String'>
    readonly scaleTier: FieldRef<"Order", 'ScaleTier'>
    readonly infraStage: FieldRef<"Order", 'InfraStage'>
    readonly industryUid: FieldRef<"Order", 'String'>
    readonly itemsJson: FieldRef<"Order", 'Json'>
    readonly totalAmountRub: FieldRef<"Order", 'Int'>
    readonly attributionJson: FieldRef<"Order", 'Json'>
    readonly status: FieldRef<"Order", 'String'>
    readonly createdAt: FieldRef<"Order", 'DateTime'>
    readonly updatedAt: FieldRef<"Order", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Order findUnique
   */
  export type OrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findUniqueOrThrow
   */
  export type OrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findFirst
   */
  export type OrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findFirstOrThrow
   */
  export type OrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findMany
   */
  export type OrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order create
   */
  export type OrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The data needed to create a Order.
     */
    data: XOR<OrderCreateInput, OrderUncheckedCreateInput>
  }

  /**
   * Order createMany
   */
  export type OrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Order createManyAndReturn
   */
  export type OrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Order update
   */
  export type OrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The data needed to update a Order.
     */
    data: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
    /**
     * Choose, which Order to update.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order updateMany
   */
  export type OrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
  }

  /**
   * Order updateManyAndReturn
   */
  export type OrderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Order upsert
   */
  export type OrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The filter to search for the Order to update in case it exists.
     */
    where: OrderWhereUniqueInput
    /**
     * In case the Order found by the `where` argument doesn't exist, create a new Order with this data.
     */
    create: XOR<OrderCreateInput, OrderUncheckedCreateInput>
    /**
     * In case the Order was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
  }

  /**
   * Order delete
   */
  export type OrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter which Order to delete.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order deleteMany
   */
  export type OrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Orders to delete
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to delete.
     */
    limit?: number
  }

  /**
   * Order.user
   */
  export type Order$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
    where?: UserWhereInput
  }

  /**
   * Order without action
   */
  export type OrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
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


  export const TaxonomyNodeScalarFieldEnum: {
    uid: 'uid',
    primaryParentUid: 'primaryParentUid',
    secondaryParentUids: 'secondaryParentUids',
    treePath: 'treePath',
    level: 'level',
    nodeType: 'nodeType',
    slug: 'slug',
    title: 'title',
    semanticSummary: 'semanticSummary',
    synonyms: 'synonyms',
    negativeKeywords: 'negativeKeywords',
    artifact: 'artifact',
    kpi: 'kpi',
    pricingModel: 'pricingModel',
    tier: 'tier',
    startPriceRub: 'startPriceRub',
    allowedFacets: 'allowedFacets',
    prerequisiteUids: 'prerequisiteUids',
    upsellUids: 'upsellUids',
    versionAdded: 'versionAdded',
    lifecycleStage: 'lifecycleStage',
    replacedByUid: 'replacedByUid',
    reviewDate: 'reviewDate',
    seoContentJson: 'seoContentJson',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TaxonomyNodeScalarFieldEnum = (typeof TaxonomyNodeScalarFieldEnum)[keyof typeof TaxonomyNodeScalarFieldEnum]


  export const BundleScalarFieldEnum: {
    uid: 'uid',
    primaryParentUid: 'primaryParentUid',
    secondaryParentUids: 'secondaryParentUids',
    treePath: 'treePath',
    slug: 'slug',
    title: 'title',
    semanticSummary: 'semanticSummary',
    synonyms: 'synonyms',
    negativeKeywords: 'negativeKeywords',
    artifact: 'artifact',
    kpi: 'kpi',
    pricingModel: 'pricingModel',
    tier: 'tier',
    passThroughCost: 'passThroughCost',
    aiValueBase: 'aiValueBase',
    requiredPrerequisiteUid: 'requiredPrerequisiteUid',
    includesUids: 'includesUids',
    prerequisiteUids: 'prerequisiteUids',
    upsellUids: 'upsellUids',
    allowedFacets: 'allowedFacets',
    clientPrecondition: 'clientPrecondition',
    externalCosts: 'externalCosts',
    retainerUpsellUid: 'retainerUpsellUid',
    pwaRetentionHook: 'pwaRetentionHook',
    lifecycleStage: 'lifecycleStage',
    replacedByUid: 'replacedByUid',
    versionAdded: 'versionAdded',
    reviewDate: 'reviewDate',
    seoContentJson: 'seoContentJson',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type BundleScalarFieldEnum = (typeof BundleScalarFieldEnum)[keyof typeof BundleScalarFieldEnum]


  export const IndustryNodeScalarFieldEnum: {
    uid: 'uid',
    parentUid: 'parentUid',
    level: 'level',
    slug: 'slug',
    title: 'title',
    facetCode: 'facetCode',
    complexityMultiplier: 'complexityMultiplier',
    checkRange: 'checkRange',
    marginRange: 'marginRange',
    peakSeason: 'peakSeason',
    complianceRules: 'complianceRules',
    mainPain: 'mainPain',
    scopeOut: 'scopeOut',
    routingRule: 'routingRule',
    entryBundles: 'entryBundles',
    aiHookTitle: 'aiHookTitle',
    qualifierQuestions: 'qualifierQuestions',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type IndustryNodeScalarFieldEnum = (typeof IndustryNodeScalarFieldEnum)[keyof typeof IndustryNodeScalarFieldEnum]


  export const NicheSolutionBridgeScalarFieldEnum: {
    id: 'id',
    industryUid: 'industryUid',
    bundleUid: 'bundleUid',
    serviceUid: 'serviceUid',
    staticH1: 'staticH1',
    directAnswerBlock: 'directAnswerBlock',
    faqJson: 'faqJson',
    complianceChecked: 'complianceChecked',
    indexStatus: 'indexStatus',
    rolloutBatch: 'rolloutBatch',
    publishedAt: 'publishedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type NicheSolutionBridgeScalarFieldEnum = (typeof NicheSolutionBridgeScalarFieldEnum)[keyof typeof NicheSolutionBridgeScalarFieldEnum]


  export const OrderScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    clientName: 'clientName',
    clientPhone: 'clientPhone',
    clientEmail: 'clientEmail',
    scaleTier: 'scaleTier',
    infraStage: 'infraStage',
    industryUid: 'industryUid',
    itemsJson: 'itemsJson',
    totalAmountRub: 'totalAmountRub',
    attributionJson: 'attributionJson',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type OrderScalarFieldEnum = (typeof OrderScalarFieldEnum)[keyof typeof OrderScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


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
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'NodeType'
   */
  export type EnumNodeTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NodeType'>
    


  /**
   * Reference to a field of type 'NodeType[]'
   */
  export type ListEnumNodeTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NodeType[]'>
    


  /**
   * Reference to a field of type 'LifecycleStage'
   */
  export type EnumLifecycleStageFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LifecycleStage'>
    


  /**
   * Reference to a field of type 'LifecycleStage[]'
   */
  export type ListEnumLifecycleStageFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LifecycleStage[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'IndexStatus'
   */
  export type EnumIndexStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'IndexStatus'>
    


  /**
   * Reference to a field of type 'IndexStatus[]'
   */
  export type ListEnumIndexStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'IndexStatus[]'>
    


  /**
   * Reference to a field of type 'ScaleTier'
   */
  export type EnumScaleTierFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ScaleTier'>
    


  /**
   * Reference to a field of type 'ScaleTier[]'
   */
  export type ListEnumScaleTierFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ScaleTier[]'>
    


  /**
   * Reference to a field of type 'InfraStage'
   */
  export type EnumInfraStageFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InfraStage'>
    


  /**
   * Reference to a field of type 'InfraStage[]'
   */
  export type ListEnumInfraStageFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InfraStage[]'>
    
  /**
   * Deep Input Types
   */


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
    orders?: OrderListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    accounts?: AccountOrderByRelationAggregateInput
    sessions?: SessionOrderByRelationAggregateInput
    orders?: OrderOrderByRelationAggregateInput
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
    orders?: OrderListRelationFilter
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

  export type TaxonomyNodeWhereInput = {
    AND?: TaxonomyNodeWhereInput | TaxonomyNodeWhereInput[]
    OR?: TaxonomyNodeWhereInput[]
    NOT?: TaxonomyNodeWhereInput | TaxonomyNodeWhereInput[]
    uid?: StringFilter<"TaxonomyNode"> | string
    primaryParentUid?: StringNullableFilter<"TaxonomyNode"> | string | null
    secondaryParentUids?: StringNullableListFilter<"TaxonomyNode">
    treePath?: StringFilter<"TaxonomyNode"> | string
    level?: IntFilter<"TaxonomyNode"> | number
    nodeType?: EnumNodeTypeFilter<"TaxonomyNode"> | $Enums.NodeType
    slug?: StringFilter<"TaxonomyNode"> | string
    title?: StringFilter<"TaxonomyNode"> | string
    semanticSummary?: StringFilter<"TaxonomyNode"> | string
    synonyms?: StringNullableListFilter<"TaxonomyNode">
    negativeKeywords?: StringNullableListFilter<"TaxonomyNode">
    artifact?: StringNullableFilter<"TaxonomyNode"> | string | null
    kpi?: StringNullableFilter<"TaxonomyNode"> | string | null
    pricingModel?: StringFilter<"TaxonomyNode"> | string
    tier?: StringFilter<"TaxonomyNode"> | string
    startPriceRub?: IntFilter<"TaxonomyNode"> | number
    allowedFacets?: StringNullableListFilter<"TaxonomyNode">
    prerequisiteUids?: StringNullableListFilter<"TaxonomyNode">
    upsellUids?: StringNullableListFilter<"TaxonomyNode">
    versionAdded?: StringFilter<"TaxonomyNode"> | string
    lifecycleStage?: EnumLifecycleStageFilter<"TaxonomyNode"> | $Enums.LifecycleStage
    replacedByUid?: StringNullableFilter<"TaxonomyNode"> | string | null
    reviewDate?: StringNullableFilter<"TaxonomyNode"> | string | null
    seoContentJson?: JsonNullableFilter<"TaxonomyNode">
    createdAt?: DateTimeFilter<"TaxonomyNode"> | Date | string
    updatedAt?: DateTimeFilter<"TaxonomyNode"> | Date | string
    bridges?: NicheSolutionBridgeListRelationFilter
  }

  export type TaxonomyNodeOrderByWithRelationInput = {
    uid?: SortOrder
    primaryParentUid?: SortOrderInput | SortOrder
    secondaryParentUids?: SortOrder
    treePath?: SortOrder
    level?: SortOrder
    nodeType?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semanticSummary?: SortOrder
    synonyms?: SortOrder
    negativeKeywords?: SortOrder
    artifact?: SortOrderInput | SortOrder
    kpi?: SortOrderInput | SortOrder
    pricingModel?: SortOrder
    tier?: SortOrder
    startPriceRub?: SortOrder
    allowedFacets?: SortOrder
    prerequisiteUids?: SortOrder
    upsellUids?: SortOrder
    versionAdded?: SortOrder
    lifecycleStage?: SortOrder
    replacedByUid?: SortOrderInput | SortOrder
    reviewDate?: SortOrderInput | SortOrder
    seoContentJson?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    bridges?: NicheSolutionBridgeOrderByRelationAggregateInput
  }

  export type TaxonomyNodeWhereUniqueInput = Prisma.AtLeast<{
    uid?: string
    treePath?: string
    slug?: string
    AND?: TaxonomyNodeWhereInput | TaxonomyNodeWhereInput[]
    OR?: TaxonomyNodeWhereInput[]
    NOT?: TaxonomyNodeWhereInput | TaxonomyNodeWhereInput[]
    primaryParentUid?: StringNullableFilter<"TaxonomyNode"> | string | null
    secondaryParentUids?: StringNullableListFilter<"TaxonomyNode">
    level?: IntFilter<"TaxonomyNode"> | number
    nodeType?: EnumNodeTypeFilter<"TaxonomyNode"> | $Enums.NodeType
    title?: StringFilter<"TaxonomyNode"> | string
    semanticSummary?: StringFilter<"TaxonomyNode"> | string
    synonyms?: StringNullableListFilter<"TaxonomyNode">
    negativeKeywords?: StringNullableListFilter<"TaxonomyNode">
    artifact?: StringNullableFilter<"TaxonomyNode"> | string | null
    kpi?: StringNullableFilter<"TaxonomyNode"> | string | null
    pricingModel?: StringFilter<"TaxonomyNode"> | string
    tier?: StringFilter<"TaxonomyNode"> | string
    startPriceRub?: IntFilter<"TaxonomyNode"> | number
    allowedFacets?: StringNullableListFilter<"TaxonomyNode">
    prerequisiteUids?: StringNullableListFilter<"TaxonomyNode">
    upsellUids?: StringNullableListFilter<"TaxonomyNode">
    versionAdded?: StringFilter<"TaxonomyNode"> | string
    lifecycleStage?: EnumLifecycleStageFilter<"TaxonomyNode"> | $Enums.LifecycleStage
    replacedByUid?: StringNullableFilter<"TaxonomyNode"> | string | null
    reviewDate?: StringNullableFilter<"TaxonomyNode"> | string | null
    seoContentJson?: JsonNullableFilter<"TaxonomyNode">
    createdAt?: DateTimeFilter<"TaxonomyNode"> | Date | string
    updatedAt?: DateTimeFilter<"TaxonomyNode"> | Date | string
    bridges?: NicheSolutionBridgeListRelationFilter
  }, "uid" | "treePath" | "slug">

  export type TaxonomyNodeOrderByWithAggregationInput = {
    uid?: SortOrder
    primaryParentUid?: SortOrderInput | SortOrder
    secondaryParentUids?: SortOrder
    treePath?: SortOrder
    level?: SortOrder
    nodeType?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semanticSummary?: SortOrder
    synonyms?: SortOrder
    negativeKeywords?: SortOrder
    artifact?: SortOrderInput | SortOrder
    kpi?: SortOrderInput | SortOrder
    pricingModel?: SortOrder
    tier?: SortOrder
    startPriceRub?: SortOrder
    allowedFacets?: SortOrder
    prerequisiteUids?: SortOrder
    upsellUids?: SortOrder
    versionAdded?: SortOrder
    lifecycleStage?: SortOrder
    replacedByUid?: SortOrderInput | SortOrder
    reviewDate?: SortOrderInput | SortOrder
    seoContentJson?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TaxonomyNodeCountOrderByAggregateInput
    _avg?: TaxonomyNodeAvgOrderByAggregateInput
    _max?: TaxonomyNodeMaxOrderByAggregateInput
    _min?: TaxonomyNodeMinOrderByAggregateInput
    _sum?: TaxonomyNodeSumOrderByAggregateInput
  }

  export type TaxonomyNodeScalarWhereWithAggregatesInput = {
    AND?: TaxonomyNodeScalarWhereWithAggregatesInput | TaxonomyNodeScalarWhereWithAggregatesInput[]
    OR?: TaxonomyNodeScalarWhereWithAggregatesInput[]
    NOT?: TaxonomyNodeScalarWhereWithAggregatesInput | TaxonomyNodeScalarWhereWithAggregatesInput[]
    uid?: StringWithAggregatesFilter<"TaxonomyNode"> | string
    primaryParentUid?: StringNullableWithAggregatesFilter<"TaxonomyNode"> | string | null
    secondaryParentUids?: StringNullableListFilter<"TaxonomyNode">
    treePath?: StringWithAggregatesFilter<"TaxonomyNode"> | string
    level?: IntWithAggregatesFilter<"TaxonomyNode"> | number
    nodeType?: EnumNodeTypeWithAggregatesFilter<"TaxonomyNode"> | $Enums.NodeType
    slug?: StringWithAggregatesFilter<"TaxonomyNode"> | string
    title?: StringWithAggregatesFilter<"TaxonomyNode"> | string
    semanticSummary?: StringWithAggregatesFilter<"TaxonomyNode"> | string
    synonyms?: StringNullableListFilter<"TaxonomyNode">
    negativeKeywords?: StringNullableListFilter<"TaxonomyNode">
    artifact?: StringNullableWithAggregatesFilter<"TaxonomyNode"> | string | null
    kpi?: StringNullableWithAggregatesFilter<"TaxonomyNode"> | string | null
    pricingModel?: StringWithAggregatesFilter<"TaxonomyNode"> | string
    tier?: StringWithAggregatesFilter<"TaxonomyNode"> | string
    startPriceRub?: IntWithAggregatesFilter<"TaxonomyNode"> | number
    allowedFacets?: StringNullableListFilter<"TaxonomyNode">
    prerequisiteUids?: StringNullableListFilter<"TaxonomyNode">
    upsellUids?: StringNullableListFilter<"TaxonomyNode">
    versionAdded?: StringWithAggregatesFilter<"TaxonomyNode"> | string
    lifecycleStage?: EnumLifecycleStageWithAggregatesFilter<"TaxonomyNode"> | $Enums.LifecycleStage
    replacedByUid?: StringNullableWithAggregatesFilter<"TaxonomyNode"> | string | null
    reviewDate?: StringNullableWithAggregatesFilter<"TaxonomyNode"> | string | null
    seoContentJson?: JsonNullableWithAggregatesFilter<"TaxonomyNode">
    createdAt?: DateTimeWithAggregatesFilter<"TaxonomyNode"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TaxonomyNode"> | Date | string
  }

  export type BundleWhereInput = {
    AND?: BundleWhereInput | BundleWhereInput[]
    OR?: BundleWhereInput[]
    NOT?: BundleWhereInput | BundleWhereInput[]
    uid?: StringFilter<"Bundle"> | string
    primaryParentUid?: StringFilter<"Bundle"> | string
    secondaryParentUids?: StringNullableListFilter<"Bundle">
    treePath?: StringFilter<"Bundle"> | string
    slug?: StringFilter<"Bundle"> | string
    title?: StringFilter<"Bundle"> | string
    semanticSummary?: StringFilter<"Bundle"> | string
    synonyms?: StringNullableListFilter<"Bundle">
    negativeKeywords?: StringNullableListFilter<"Bundle">
    artifact?: StringFilter<"Bundle"> | string
    kpi?: StringFilter<"Bundle"> | string
    pricingModel?: StringFilter<"Bundle"> | string
    tier?: StringFilter<"Bundle"> | string
    passThroughCost?: IntFilter<"Bundle"> | number
    aiValueBase?: IntFilter<"Bundle"> | number
    requiredPrerequisiteUid?: StringNullableFilter<"Bundle"> | string | null
    includesUids?: StringNullableListFilter<"Bundle">
    prerequisiteUids?: StringNullableListFilter<"Bundle">
    upsellUids?: StringNullableListFilter<"Bundle">
    allowedFacets?: StringNullableListFilter<"Bundle">
    clientPrecondition?: StringFilter<"Bundle"> | string
    externalCosts?: StringFilter<"Bundle"> | string
    retainerUpsellUid?: StringNullableFilter<"Bundle"> | string | null
    pwaRetentionHook?: StringFilter<"Bundle"> | string
    lifecycleStage?: EnumLifecycleStageFilter<"Bundle"> | $Enums.LifecycleStage
    replacedByUid?: StringNullableFilter<"Bundle"> | string | null
    versionAdded?: StringFilter<"Bundle"> | string
    reviewDate?: StringNullableFilter<"Bundle"> | string | null
    seoContentJson?: JsonNullableFilter<"Bundle">
    createdAt?: DateTimeFilter<"Bundle"> | Date | string
    updatedAt?: DateTimeFilter<"Bundle"> | Date | string
    bridges?: NicheSolutionBridgeListRelationFilter
  }

  export type BundleOrderByWithRelationInput = {
    uid?: SortOrder
    primaryParentUid?: SortOrder
    secondaryParentUids?: SortOrder
    treePath?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semanticSummary?: SortOrder
    synonyms?: SortOrder
    negativeKeywords?: SortOrder
    artifact?: SortOrder
    kpi?: SortOrder
    pricingModel?: SortOrder
    tier?: SortOrder
    passThroughCost?: SortOrder
    aiValueBase?: SortOrder
    requiredPrerequisiteUid?: SortOrderInput | SortOrder
    includesUids?: SortOrder
    prerequisiteUids?: SortOrder
    upsellUids?: SortOrder
    allowedFacets?: SortOrder
    clientPrecondition?: SortOrder
    externalCosts?: SortOrder
    retainerUpsellUid?: SortOrderInput | SortOrder
    pwaRetentionHook?: SortOrder
    lifecycleStage?: SortOrder
    replacedByUid?: SortOrderInput | SortOrder
    versionAdded?: SortOrder
    reviewDate?: SortOrderInput | SortOrder
    seoContentJson?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    bridges?: NicheSolutionBridgeOrderByRelationAggregateInput
  }

  export type BundleWhereUniqueInput = Prisma.AtLeast<{
    uid?: string
    treePath?: string
    slug?: string
    AND?: BundleWhereInput | BundleWhereInput[]
    OR?: BundleWhereInput[]
    NOT?: BundleWhereInput | BundleWhereInput[]
    primaryParentUid?: StringFilter<"Bundle"> | string
    secondaryParentUids?: StringNullableListFilter<"Bundle">
    title?: StringFilter<"Bundle"> | string
    semanticSummary?: StringFilter<"Bundle"> | string
    synonyms?: StringNullableListFilter<"Bundle">
    negativeKeywords?: StringNullableListFilter<"Bundle">
    artifact?: StringFilter<"Bundle"> | string
    kpi?: StringFilter<"Bundle"> | string
    pricingModel?: StringFilter<"Bundle"> | string
    tier?: StringFilter<"Bundle"> | string
    passThroughCost?: IntFilter<"Bundle"> | number
    aiValueBase?: IntFilter<"Bundle"> | number
    requiredPrerequisiteUid?: StringNullableFilter<"Bundle"> | string | null
    includesUids?: StringNullableListFilter<"Bundle">
    prerequisiteUids?: StringNullableListFilter<"Bundle">
    upsellUids?: StringNullableListFilter<"Bundle">
    allowedFacets?: StringNullableListFilter<"Bundle">
    clientPrecondition?: StringFilter<"Bundle"> | string
    externalCosts?: StringFilter<"Bundle"> | string
    retainerUpsellUid?: StringNullableFilter<"Bundle"> | string | null
    pwaRetentionHook?: StringFilter<"Bundle"> | string
    lifecycleStage?: EnumLifecycleStageFilter<"Bundle"> | $Enums.LifecycleStage
    replacedByUid?: StringNullableFilter<"Bundle"> | string | null
    versionAdded?: StringFilter<"Bundle"> | string
    reviewDate?: StringNullableFilter<"Bundle"> | string | null
    seoContentJson?: JsonNullableFilter<"Bundle">
    createdAt?: DateTimeFilter<"Bundle"> | Date | string
    updatedAt?: DateTimeFilter<"Bundle"> | Date | string
    bridges?: NicheSolutionBridgeListRelationFilter
  }, "uid" | "treePath" | "slug">

  export type BundleOrderByWithAggregationInput = {
    uid?: SortOrder
    primaryParentUid?: SortOrder
    secondaryParentUids?: SortOrder
    treePath?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semanticSummary?: SortOrder
    synonyms?: SortOrder
    negativeKeywords?: SortOrder
    artifact?: SortOrder
    kpi?: SortOrder
    pricingModel?: SortOrder
    tier?: SortOrder
    passThroughCost?: SortOrder
    aiValueBase?: SortOrder
    requiredPrerequisiteUid?: SortOrderInput | SortOrder
    includesUids?: SortOrder
    prerequisiteUids?: SortOrder
    upsellUids?: SortOrder
    allowedFacets?: SortOrder
    clientPrecondition?: SortOrder
    externalCosts?: SortOrder
    retainerUpsellUid?: SortOrderInput | SortOrder
    pwaRetentionHook?: SortOrder
    lifecycleStage?: SortOrder
    replacedByUid?: SortOrderInput | SortOrder
    versionAdded?: SortOrder
    reviewDate?: SortOrderInput | SortOrder
    seoContentJson?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: BundleCountOrderByAggregateInput
    _avg?: BundleAvgOrderByAggregateInput
    _max?: BundleMaxOrderByAggregateInput
    _min?: BundleMinOrderByAggregateInput
    _sum?: BundleSumOrderByAggregateInput
  }

  export type BundleScalarWhereWithAggregatesInput = {
    AND?: BundleScalarWhereWithAggregatesInput | BundleScalarWhereWithAggregatesInput[]
    OR?: BundleScalarWhereWithAggregatesInput[]
    NOT?: BundleScalarWhereWithAggregatesInput | BundleScalarWhereWithAggregatesInput[]
    uid?: StringWithAggregatesFilter<"Bundle"> | string
    primaryParentUid?: StringWithAggregatesFilter<"Bundle"> | string
    secondaryParentUids?: StringNullableListFilter<"Bundle">
    treePath?: StringWithAggregatesFilter<"Bundle"> | string
    slug?: StringWithAggregatesFilter<"Bundle"> | string
    title?: StringWithAggregatesFilter<"Bundle"> | string
    semanticSummary?: StringWithAggregatesFilter<"Bundle"> | string
    synonyms?: StringNullableListFilter<"Bundle">
    negativeKeywords?: StringNullableListFilter<"Bundle">
    artifact?: StringWithAggregatesFilter<"Bundle"> | string
    kpi?: StringWithAggregatesFilter<"Bundle"> | string
    pricingModel?: StringWithAggregatesFilter<"Bundle"> | string
    tier?: StringWithAggregatesFilter<"Bundle"> | string
    passThroughCost?: IntWithAggregatesFilter<"Bundle"> | number
    aiValueBase?: IntWithAggregatesFilter<"Bundle"> | number
    requiredPrerequisiteUid?: StringNullableWithAggregatesFilter<"Bundle"> | string | null
    includesUids?: StringNullableListFilter<"Bundle">
    prerequisiteUids?: StringNullableListFilter<"Bundle">
    upsellUids?: StringNullableListFilter<"Bundle">
    allowedFacets?: StringNullableListFilter<"Bundle">
    clientPrecondition?: StringWithAggregatesFilter<"Bundle"> | string
    externalCosts?: StringWithAggregatesFilter<"Bundle"> | string
    retainerUpsellUid?: StringNullableWithAggregatesFilter<"Bundle"> | string | null
    pwaRetentionHook?: StringWithAggregatesFilter<"Bundle"> | string
    lifecycleStage?: EnumLifecycleStageWithAggregatesFilter<"Bundle"> | $Enums.LifecycleStage
    replacedByUid?: StringNullableWithAggregatesFilter<"Bundle"> | string | null
    versionAdded?: StringWithAggregatesFilter<"Bundle"> | string
    reviewDate?: StringNullableWithAggregatesFilter<"Bundle"> | string | null
    seoContentJson?: JsonNullableWithAggregatesFilter<"Bundle">
    createdAt?: DateTimeWithAggregatesFilter<"Bundle"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Bundle"> | Date | string
  }

  export type IndustryNodeWhereInput = {
    AND?: IndustryNodeWhereInput | IndustryNodeWhereInput[]
    OR?: IndustryNodeWhereInput[]
    NOT?: IndustryNodeWhereInput | IndustryNodeWhereInput[]
    uid?: StringFilter<"IndustryNode"> | string
    parentUid?: StringNullableFilter<"IndustryNode"> | string | null
    level?: IntFilter<"IndustryNode"> | number
    slug?: StringFilter<"IndustryNode"> | string
    title?: StringFilter<"IndustryNode"> | string
    facetCode?: StringFilter<"IndustryNode"> | string
    complexityMultiplier?: FloatFilter<"IndustryNode"> | number
    checkRange?: StringNullableFilter<"IndustryNode"> | string | null
    marginRange?: StringNullableFilter<"IndustryNode"> | string | null
    peakSeason?: StringNullableFilter<"IndustryNode"> | string | null
    complianceRules?: StringFilter<"IndustryNode"> | string
    mainPain?: StringFilter<"IndustryNode"> | string
    scopeOut?: StringNullableFilter<"IndustryNode"> | string | null
    routingRule?: StringNullableFilter<"IndustryNode"> | string | null
    entryBundles?: StringNullableListFilter<"IndustryNode">
    aiHookTitle?: StringNullableFilter<"IndustryNode"> | string | null
    qualifierQuestions?: JsonNullableFilter<"IndustryNode">
    createdAt?: DateTimeFilter<"IndustryNode"> | Date | string
    updatedAt?: DateTimeFilter<"IndustryNode"> | Date | string
    bridges?: NicheSolutionBridgeListRelationFilter
  }

  export type IndustryNodeOrderByWithRelationInput = {
    uid?: SortOrder
    parentUid?: SortOrderInput | SortOrder
    level?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    facetCode?: SortOrder
    complexityMultiplier?: SortOrder
    checkRange?: SortOrderInput | SortOrder
    marginRange?: SortOrderInput | SortOrder
    peakSeason?: SortOrderInput | SortOrder
    complianceRules?: SortOrder
    mainPain?: SortOrder
    scopeOut?: SortOrderInput | SortOrder
    routingRule?: SortOrderInput | SortOrder
    entryBundles?: SortOrder
    aiHookTitle?: SortOrderInput | SortOrder
    qualifierQuestions?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    bridges?: NicheSolutionBridgeOrderByRelationAggregateInput
  }

  export type IndustryNodeWhereUniqueInput = Prisma.AtLeast<{
    uid?: string
    slug?: string
    AND?: IndustryNodeWhereInput | IndustryNodeWhereInput[]
    OR?: IndustryNodeWhereInput[]
    NOT?: IndustryNodeWhereInput | IndustryNodeWhereInput[]
    parentUid?: StringNullableFilter<"IndustryNode"> | string | null
    level?: IntFilter<"IndustryNode"> | number
    title?: StringFilter<"IndustryNode"> | string
    facetCode?: StringFilter<"IndustryNode"> | string
    complexityMultiplier?: FloatFilter<"IndustryNode"> | number
    checkRange?: StringNullableFilter<"IndustryNode"> | string | null
    marginRange?: StringNullableFilter<"IndustryNode"> | string | null
    peakSeason?: StringNullableFilter<"IndustryNode"> | string | null
    complianceRules?: StringFilter<"IndustryNode"> | string
    mainPain?: StringFilter<"IndustryNode"> | string
    scopeOut?: StringNullableFilter<"IndustryNode"> | string | null
    routingRule?: StringNullableFilter<"IndustryNode"> | string | null
    entryBundles?: StringNullableListFilter<"IndustryNode">
    aiHookTitle?: StringNullableFilter<"IndustryNode"> | string | null
    qualifierQuestions?: JsonNullableFilter<"IndustryNode">
    createdAt?: DateTimeFilter<"IndustryNode"> | Date | string
    updatedAt?: DateTimeFilter<"IndustryNode"> | Date | string
    bridges?: NicheSolutionBridgeListRelationFilter
  }, "uid" | "slug">

  export type IndustryNodeOrderByWithAggregationInput = {
    uid?: SortOrder
    parentUid?: SortOrderInput | SortOrder
    level?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    facetCode?: SortOrder
    complexityMultiplier?: SortOrder
    checkRange?: SortOrderInput | SortOrder
    marginRange?: SortOrderInput | SortOrder
    peakSeason?: SortOrderInput | SortOrder
    complianceRules?: SortOrder
    mainPain?: SortOrder
    scopeOut?: SortOrderInput | SortOrder
    routingRule?: SortOrderInput | SortOrder
    entryBundles?: SortOrder
    aiHookTitle?: SortOrderInput | SortOrder
    qualifierQuestions?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: IndustryNodeCountOrderByAggregateInput
    _avg?: IndustryNodeAvgOrderByAggregateInput
    _max?: IndustryNodeMaxOrderByAggregateInput
    _min?: IndustryNodeMinOrderByAggregateInput
    _sum?: IndustryNodeSumOrderByAggregateInput
  }

  export type IndustryNodeScalarWhereWithAggregatesInput = {
    AND?: IndustryNodeScalarWhereWithAggregatesInput | IndustryNodeScalarWhereWithAggregatesInput[]
    OR?: IndustryNodeScalarWhereWithAggregatesInput[]
    NOT?: IndustryNodeScalarWhereWithAggregatesInput | IndustryNodeScalarWhereWithAggregatesInput[]
    uid?: StringWithAggregatesFilter<"IndustryNode"> | string
    parentUid?: StringNullableWithAggregatesFilter<"IndustryNode"> | string | null
    level?: IntWithAggregatesFilter<"IndustryNode"> | number
    slug?: StringWithAggregatesFilter<"IndustryNode"> | string
    title?: StringWithAggregatesFilter<"IndustryNode"> | string
    facetCode?: StringWithAggregatesFilter<"IndustryNode"> | string
    complexityMultiplier?: FloatWithAggregatesFilter<"IndustryNode"> | number
    checkRange?: StringNullableWithAggregatesFilter<"IndustryNode"> | string | null
    marginRange?: StringNullableWithAggregatesFilter<"IndustryNode"> | string | null
    peakSeason?: StringNullableWithAggregatesFilter<"IndustryNode"> | string | null
    complianceRules?: StringWithAggregatesFilter<"IndustryNode"> | string
    mainPain?: StringWithAggregatesFilter<"IndustryNode"> | string
    scopeOut?: StringNullableWithAggregatesFilter<"IndustryNode"> | string | null
    routingRule?: StringNullableWithAggregatesFilter<"IndustryNode"> | string | null
    entryBundles?: StringNullableListFilter<"IndustryNode">
    aiHookTitle?: StringNullableWithAggregatesFilter<"IndustryNode"> | string | null
    qualifierQuestions?: JsonNullableWithAggregatesFilter<"IndustryNode">
    createdAt?: DateTimeWithAggregatesFilter<"IndustryNode"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"IndustryNode"> | Date | string
  }

  export type NicheSolutionBridgeWhereInput = {
    AND?: NicheSolutionBridgeWhereInput | NicheSolutionBridgeWhereInput[]
    OR?: NicheSolutionBridgeWhereInput[]
    NOT?: NicheSolutionBridgeWhereInput | NicheSolutionBridgeWhereInput[]
    id?: StringFilter<"NicheSolutionBridge"> | string
    industryUid?: StringFilter<"NicheSolutionBridge"> | string
    bundleUid?: StringNullableFilter<"NicheSolutionBridge"> | string | null
    serviceUid?: StringNullableFilter<"NicheSolutionBridge"> | string | null
    staticH1?: StringFilter<"NicheSolutionBridge"> | string
    directAnswerBlock?: StringFilter<"NicheSolutionBridge"> | string
    faqJson?: JsonNullableFilter<"NicheSolutionBridge">
    complianceChecked?: BoolFilter<"NicheSolutionBridge"> | boolean
    indexStatus?: EnumIndexStatusFilter<"NicheSolutionBridge"> | $Enums.IndexStatus
    rolloutBatch?: IntFilter<"NicheSolutionBridge"> | number
    publishedAt?: DateTimeNullableFilter<"NicheSolutionBridge"> | Date | string | null
    createdAt?: DateTimeFilter<"NicheSolutionBridge"> | Date | string
    updatedAt?: DateTimeFilter<"NicheSolutionBridge"> | Date | string
    industry?: XOR<IndustryNodeScalarRelationFilter, IndustryNodeWhereInput>
    bundle?: XOR<BundleNullableScalarRelationFilter, BundleWhereInput> | null
    service?: XOR<TaxonomyNodeNullableScalarRelationFilter, TaxonomyNodeWhereInput> | null
  }

  export type NicheSolutionBridgeOrderByWithRelationInput = {
    id?: SortOrder
    industryUid?: SortOrder
    bundleUid?: SortOrderInput | SortOrder
    serviceUid?: SortOrderInput | SortOrder
    staticH1?: SortOrder
    directAnswerBlock?: SortOrder
    faqJson?: SortOrderInput | SortOrder
    complianceChecked?: SortOrder
    indexStatus?: SortOrder
    rolloutBatch?: SortOrder
    publishedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    industry?: IndustryNodeOrderByWithRelationInput
    bundle?: BundleOrderByWithRelationInput
    service?: TaxonomyNodeOrderByWithRelationInput
  }

  export type NicheSolutionBridgeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    industryUid_bundleUid?: NicheSolutionBridgeIndustryUidBundleUidCompoundUniqueInput
    industryUid_serviceUid?: NicheSolutionBridgeIndustryUidServiceUidCompoundUniqueInput
    AND?: NicheSolutionBridgeWhereInput | NicheSolutionBridgeWhereInput[]
    OR?: NicheSolutionBridgeWhereInput[]
    NOT?: NicheSolutionBridgeWhereInput | NicheSolutionBridgeWhereInput[]
    industryUid?: StringFilter<"NicheSolutionBridge"> | string
    bundleUid?: StringNullableFilter<"NicheSolutionBridge"> | string | null
    serviceUid?: StringNullableFilter<"NicheSolutionBridge"> | string | null
    staticH1?: StringFilter<"NicheSolutionBridge"> | string
    directAnswerBlock?: StringFilter<"NicheSolutionBridge"> | string
    faqJson?: JsonNullableFilter<"NicheSolutionBridge">
    complianceChecked?: BoolFilter<"NicheSolutionBridge"> | boolean
    indexStatus?: EnumIndexStatusFilter<"NicheSolutionBridge"> | $Enums.IndexStatus
    rolloutBatch?: IntFilter<"NicheSolutionBridge"> | number
    publishedAt?: DateTimeNullableFilter<"NicheSolutionBridge"> | Date | string | null
    createdAt?: DateTimeFilter<"NicheSolutionBridge"> | Date | string
    updatedAt?: DateTimeFilter<"NicheSolutionBridge"> | Date | string
    industry?: XOR<IndustryNodeScalarRelationFilter, IndustryNodeWhereInput>
    bundle?: XOR<BundleNullableScalarRelationFilter, BundleWhereInput> | null
    service?: XOR<TaxonomyNodeNullableScalarRelationFilter, TaxonomyNodeWhereInput> | null
  }, "id" | "industryUid_bundleUid" | "industryUid_serviceUid">

  export type NicheSolutionBridgeOrderByWithAggregationInput = {
    id?: SortOrder
    industryUid?: SortOrder
    bundleUid?: SortOrderInput | SortOrder
    serviceUid?: SortOrderInput | SortOrder
    staticH1?: SortOrder
    directAnswerBlock?: SortOrder
    faqJson?: SortOrderInput | SortOrder
    complianceChecked?: SortOrder
    indexStatus?: SortOrder
    rolloutBatch?: SortOrder
    publishedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: NicheSolutionBridgeCountOrderByAggregateInput
    _avg?: NicheSolutionBridgeAvgOrderByAggregateInput
    _max?: NicheSolutionBridgeMaxOrderByAggregateInput
    _min?: NicheSolutionBridgeMinOrderByAggregateInput
    _sum?: NicheSolutionBridgeSumOrderByAggregateInput
  }

  export type NicheSolutionBridgeScalarWhereWithAggregatesInput = {
    AND?: NicheSolutionBridgeScalarWhereWithAggregatesInput | NicheSolutionBridgeScalarWhereWithAggregatesInput[]
    OR?: NicheSolutionBridgeScalarWhereWithAggregatesInput[]
    NOT?: NicheSolutionBridgeScalarWhereWithAggregatesInput | NicheSolutionBridgeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"NicheSolutionBridge"> | string
    industryUid?: StringWithAggregatesFilter<"NicheSolutionBridge"> | string
    bundleUid?: StringNullableWithAggregatesFilter<"NicheSolutionBridge"> | string | null
    serviceUid?: StringNullableWithAggregatesFilter<"NicheSolutionBridge"> | string | null
    staticH1?: StringWithAggregatesFilter<"NicheSolutionBridge"> | string
    directAnswerBlock?: StringWithAggregatesFilter<"NicheSolutionBridge"> | string
    faqJson?: JsonNullableWithAggregatesFilter<"NicheSolutionBridge">
    complianceChecked?: BoolWithAggregatesFilter<"NicheSolutionBridge"> | boolean
    indexStatus?: EnumIndexStatusWithAggregatesFilter<"NicheSolutionBridge"> | $Enums.IndexStatus
    rolloutBatch?: IntWithAggregatesFilter<"NicheSolutionBridge"> | number
    publishedAt?: DateTimeNullableWithAggregatesFilter<"NicheSolutionBridge"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"NicheSolutionBridge"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"NicheSolutionBridge"> | Date | string
  }

  export type OrderWhereInput = {
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    id?: StringFilter<"Order"> | string
    userId?: StringNullableFilter<"Order"> | string | null
    clientName?: StringNullableFilter<"Order"> | string | null
    clientPhone?: StringFilter<"Order"> | string
    clientEmail?: StringNullableFilter<"Order"> | string | null
    scaleTier?: EnumScaleTierFilter<"Order"> | $Enums.ScaleTier
    infraStage?: EnumInfraStageFilter<"Order"> | $Enums.InfraStage
    industryUid?: StringNullableFilter<"Order"> | string | null
    itemsJson?: JsonFilter<"Order">
    totalAmountRub?: IntFilter<"Order"> | number
    attributionJson?: JsonNullableFilter<"Order">
    status?: StringFilter<"Order"> | string
    createdAt?: DateTimeFilter<"Order"> | Date | string
    updatedAt?: DateTimeFilter<"Order"> | Date | string
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }

  export type OrderOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    clientName?: SortOrderInput | SortOrder
    clientPhone?: SortOrder
    clientEmail?: SortOrderInput | SortOrder
    scaleTier?: SortOrder
    infraStage?: SortOrder
    industryUid?: SortOrderInput | SortOrder
    itemsJson?: SortOrder
    totalAmountRub?: SortOrder
    attributionJson?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type OrderWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    userId?: StringNullableFilter<"Order"> | string | null
    clientName?: StringNullableFilter<"Order"> | string | null
    clientPhone?: StringFilter<"Order"> | string
    clientEmail?: StringNullableFilter<"Order"> | string | null
    scaleTier?: EnumScaleTierFilter<"Order"> | $Enums.ScaleTier
    infraStage?: EnumInfraStageFilter<"Order"> | $Enums.InfraStage
    industryUid?: StringNullableFilter<"Order"> | string | null
    itemsJson?: JsonFilter<"Order">
    totalAmountRub?: IntFilter<"Order"> | number
    attributionJson?: JsonNullableFilter<"Order">
    status?: StringFilter<"Order"> | string
    createdAt?: DateTimeFilter<"Order"> | Date | string
    updatedAt?: DateTimeFilter<"Order"> | Date | string
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }, "id">

  export type OrderOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    clientName?: SortOrderInput | SortOrder
    clientPhone?: SortOrder
    clientEmail?: SortOrderInput | SortOrder
    scaleTier?: SortOrder
    infraStage?: SortOrder
    industryUid?: SortOrderInput | SortOrder
    itemsJson?: SortOrder
    totalAmountRub?: SortOrder
    attributionJson?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OrderCountOrderByAggregateInput
    _avg?: OrderAvgOrderByAggregateInput
    _max?: OrderMaxOrderByAggregateInput
    _min?: OrderMinOrderByAggregateInput
    _sum?: OrderSumOrderByAggregateInput
  }

  export type OrderScalarWhereWithAggregatesInput = {
    AND?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    OR?: OrderScalarWhereWithAggregatesInput[]
    NOT?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Order"> | string
    userId?: StringNullableWithAggregatesFilter<"Order"> | string | null
    clientName?: StringNullableWithAggregatesFilter<"Order"> | string | null
    clientPhone?: StringWithAggregatesFilter<"Order"> | string
    clientEmail?: StringNullableWithAggregatesFilter<"Order"> | string | null
    scaleTier?: EnumScaleTierWithAggregatesFilter<"Order"> | $Enums.ScaleTier
    infraStage?: EnumInfraStageWithAggregatesFilter<"Order"> | $Enums.InfraStage
    industryUid?: StringNullableWithAggregatesFilter<"Order"> | string | null
    itemsJson?: JsonWithAggregatesFilter<"Order">
    totalAmountRub?: IntWithAggregatesFilter<"Order"> | number
    attributionJson?: JsonNullableWithAggregatesFilter<"Order">
    status?: StringWithAggregatesFilter<"Order"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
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
    orders?: OrderCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    orders?: OrderUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
    orders?: OrderUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    orders?: OrderUncheckedUpdateManyWithoutUserNestedInput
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

  export type TaxonomyNodeCreateInput = {
    uid: string
    primaryParentUid?: string | null
    secondaryParentUids?: TaxonomyNodeCreatesecondaryParentUidsInput | string[]
    treePath: string
    level: number
    nodeType: $Enums.NodeType
    slug: string
    title: string
    semanticSummary: string
    synonyms?: TaxonomyNodeCreatesynonymsInput | string[]
    negativeKeywords?: TaxonomyNodeCreatenegativeKeywordsInput | string[]
    artifact?: string | null
    kpi?: string | null
    pricingModel?: string
    tier?: string
    startPriceRub?: number
    allowedFacets?: TaxonomyNodeCreateallowedFacetsInput | string[]
    prerequisiteUids?: TaxonomyNodeCreateprerequisiteUidsInput | string[]
    upsellUids?: TaxonomyNodeCreateupsellUidsInput | string[]
    versionAdded?: string
    lifecycleStage?: $Enums.LifecycleStage
    replacedByUid?: string | null
    reviewDate?: string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    bridges?: NicheSolutionBridgeCreateNestedManyWithoutServiceInput
  }

  export type TaxonomyNodeUncheckedCreateInput = {
    uid: string
    primaryParentUid?: string | null
    secondaryParentUids?: TaxonomyNodeCreatesecondaryParentUidsInput | string[]
    treePath: string
    level: number
    nodeType: $Enums.NodeType
    slug: string
    title: string
    semanticSummary: string
    synonyms?: TaxonomyNodeCreatesynonymsInput | string[]
    negativeKeywords?: TaxonomyNodeCreatenegativeKeywordsInput | string[]
    artifact?: string | null
    kpi?: string | null
    pricingModel?: string
    tier?: string
    startPriceRub?: number
    allowedFacets?: TaxonomyNodeCreateallowedFacetsInput | string[]
    prerequisiteUids?: TaxonomyNodeCreateprerequisiteUidsInput | string[]
    upsellUids?: TaxonomyNodeCreateupsellUidsInput | string[]
    versionAdded?: string
    lifecycleStage?: $Enums.LifecycleStage
    replacedByUid?: string | null
    reviewDate?: string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    bridges?: NicheSolutionBridgeUncheckedCreateNestedManyWithoutServiceInput
  }

  export type TaxonomyNodeUpdateInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primaryParentUid?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryParentUids?: TaxonomyNodeUpdatesecondaryParentUidsInput | string[]
    treePath?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    nodeType?: EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semanticSummary?: StringFieldUpdateOperationsInput | string
    synonyms?: TaxonomyNodeUpdatesynonymsInput | string[]
    negativeKeywords?: TaxonomyNodeUpdatenegativeKeywordsInput | string[]
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricingModel?: StringFieldUpdateOperationsInput | string
    tier?: StringFieldUpdateOperationsInput | string
    startPriceRub?: IntFieldUpdateOperationsInput | number
    allowedFacets?: TaxonomyNodeUpdateallowedFacetsInput | string[]
    prerequisiteUids?: TaxonomyNodeUpdateprerequisiteUidsInput | string[]
    upsellUids?: TaxonomyNodeUpdateupsellUidsInput | string[]
    versionAdded?: StringFieldUpdateOperationsInput | string
    lifecycleStage?: EnumLifecycleStageFieldUpdateOperationsInput | $Enums.LifecycleStage
    replacedByUid?: NullableStringFieldUpdateOperationsInput | string | null
    reviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bridges?: NicheSolutionBridgeUpdateManyWithoutServiceNestedInput
  }

  export type TaxonomyNodeUncheckedUpdateInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primaryParentUid?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryParentUids?: TaxonomyNodeUpdatesecondaryParentUidsInput | string[]
    treePath?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    nodeType?: EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semanticSummary?: StringFieldUpdateOperationsInput | string
    synonyms?: TaxonomyNodeUpdatesynonymsInput | string[]
    negativeKeywords?: TaxonomyNodeUpdatenegativeKeywordsInput | string[]
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricingModel?: StringFieldUpdateOperationsInput | string
    tier?: StringFieldUpdateOperationsInput | string
    startPriceRub?: IntFieldUpdateOperationsInput | number
    allowedFacets?: TaxonomyNodeUpdateallowedFacetsInput | string[]
    prerequisiteUids?: TaxonomyNodeUpdateprerequisiteUidsInput | string[]
    upsellUids?: TaxonomyNodeUpdateupsellUidsInput | string[]
    versionAdded?: StringFieldUpdateOperationsInput | string
    lifecycleStage?: EnumLifecycleStageFieldUpdateOperationsInput | $Enums.LifecycleStage
    replacedByUid?: NullableStringFieldUpdateOperationsInput | string | null
    reviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bridges?: NicheSolutionBridgeUncheckedUpdateManyWithoutServiceNestedInput
  }

  export type TaxonomyNodeCreateManyInput = {
    uid: string
    primaryParentUid?: string | null
    secondaryParentUids?: TaxonomyNodeCreatesecondaryParentUidsInput | string[]
    treePath: string
    level: number
    nodeType: $Enums.NodeType
    slug: string
    title: string
    semanticSummary: string
    synonyms?: TaxonomyNodeCreatesynonymsInput | string[]
    negativeKeywords?: TaxonomyNodeCreatenegativeKeywordsInput | string[]
    artifact?: string | null
    kpi?: string | null
    pricingModel?: string
    tier?: string
    startPriceRub?: number
    allowedFacets?: TaxonomyNodeCreateallowedFacetsInput | string[]
    prerequisiteUids?: TaxonomyNodeCreateprerequisiteUidsInput | string[]
    upsellUids?: TaxonomyNodeCreateupsellUidsInput | string[]
    versionAdded?: string
    lifecycleStage?: $Enums.LifecycleStage
    replacedByUid?: string | null
    reviewDate?: string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaxonomyNodeUpdateManyMutationInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primaryParentUid?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryParentUids?: TaxonomyNodeUpdatesecondaryParentUidsInput | string[]
    treePath?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    nodeType?: EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semanticSummary?: StringFieldUpdateOperationsInput | string
    synonyms?: TaxonomyNodeUpdatesynonymsInput | string[]
    negativeKeywords?: TaxonomyNodeUpdatenegativeKeywordsInput | string[]
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricingModel?: StringFieldUpdateOperationsInput | string
    tier?: StringFieldUpdateOperationsInput | string
    startPriceRub?: IntFieldUpdateOperationsInput | number
    allowedFacets?: TaxonomyNodeUpdateallowedFacetsInput | string[]
    prerequisiteUids?: TaxonomyNodeUpdateprerequisiteUidsInput | string[]
    upsellUids?: TaxonomyNodeUpdateupsellUidsInput | string[]
    versionAdded?: StringFieldUpdateOperationsInput | string
    lifecycleStage?: EnumLifecycleStageFieldUpdateOperationsInput | $Enums.LifecycleStage
    replacedByUid?: NullableStringFieldUpdateOperationsInput | string | null
    reviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaxonomyNodeUncheckedUpdateManyInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primaryParentUid?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryParentUids?: TaxonomyNodeUpdatesecondaryParentUidsInput | string[]
    treePath?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    nodeType?: EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semanticSummary?: StringFieldUpdateOperationsInput | string
    synonyms?: TaxonomyNodeUpdatesynonymsInput | string[]
    negativeKeywords?: TaxonomyNodeUpdatenegativeKeywordsInput | string[]
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricingModel?: StringFieldUpdateOperationsInput | string
    tier?: StringFieldUpdateOperationsInput | string
    startPriceRub?: IntFieldUpdateOperationsInput | number
    allowedFacets?: TaxonomyNodeUpdateallowedFacetsInput | string[]
    prerequisiteUids?: TaxonomyNodeUpdateprerequisiteUidsInput | string[]
    upsellUids?: TaxonomyNodeUpdateupsellUidsInput | string[]
    versionAdded?: StringFieldUpdateOperationsInput | string
    lifecycleStage?: EnumLifecycleStageFieldUpdateOperationsInput | $Enums.LifecycleStage
    replacedByUid?: NullableStringFieldUpdateOperationsInput | string | null
    reviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BundleCreateInput = {
    uid: string
    primaryParentUid: string
    secondaryParentUids?: BundleCreatesecondaryParentUidsInput | string[]
    treePath: string
    slug: string
    title: string
    semanticSummary: string
    synonyms?: BundleCreatesynonymsInput | string[]
    negativeKeywords?: BundleCreatenegativeKeywordsInput | string[]
    artifact: string
    kpi: string
    pricingModel?: string
    tier?: string
    passThroughCost?: number
    aiValueBase?: number
    requiredPrerequisiteUid?: string | null
    includesUids?: BundleCreateincludesUidsInput | string[]
    prerequisiteUids?: BundleCreateprerequisiteUidsInput | string[]
    upsellUids?: BundleCreateupsellUidsInput | string[]
    allowedFacets?: BundleCreateallowedFacetsInput | string[]
    clientPrecondition: string
    externalCosts: string
    retainerUpsellUid?: string | null
    pwaRetentionHook: string
    lifecycleStage?: $Enums.LifecycleStage
    replacedByUid?: string | null
    versionAdded?: string
    reviewDate?: string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    bridges?: NicheSolutionBridgeCreateNestedManyWithoutBundleInput
  }

  export type BundleUncheckedCreateInput = {
    uid: string
    primaryParentUid: string
    secondaryParentUids?: BundleCreatesecondaryParentUidsInput | string[]
    treePath: string
    slug: string
    title: string
    semanticSummary: string
    synonyms?: BundleCreatesynonymsInput | string[]
    negativeKeywords?: BundleCreatenegativeKeywordsInput | string[]
    artifact: string
    kpi: string
    pricingModel?: string
    tier?: string
    passThroughCost?: number
    aiValueBase?: number
    requiredPrerequisiteUid?: string | null
    includesUids?: BundleCreateincludesUidsInput | string[]
    prerequisiteUids?: BundleCreateprerequisiteUidsInput | string[]
    upsellUids?: BundleCreateupsellUidsInput | string[]
    allowedFacets?: BundleCreateallowedFacetsInput | string[]
    clientPrecondition: string
    externalCosts: string
    retainerUpsellUid?: string | null
    pwaRetentionHook: string
    lifecycleStage?: $Enums.LifecycleStage
    replacedByUid?: string | null
    versionAdded?: string
    reviewDate?: string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    bridges?: NicheSolutionBridgeUncheckedCreateNestedManyWithoutBundleInput
  }

  export type BundleUpdateInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primaryParentUid?: StringFieldUpdateOperationsInput | string
    secondaryParentUids?: BundleUpdatesecondaryParentUidsInput | string[]
    treePath?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semanticSummary?: StringFieldUpdateOperationsInput | string
    synonyms?: BundleUpdatesynonymsInput | string[]
    negativeKeywords?: BundleUpdatenegativeKeywordsInput | string[]
    artifact?: StringFieldUpdateOperationsInput | string
    kpi?: StringFieldUpdateOperationsInput | string
    pricingModel?: StringFieldUpdateOperationsInput | string
    tier?: StringFieldUpdateOperationsInput | string
    passThroughCost?: IntFieldUpdateOperationsInput | number
    aiValueBase?: IntFieldUpdateOperationsInput | number
    requiredPrerequisiteUid?: NullableStringFieldUpdateOperationsInput | string | null
    includesUids?: BundleUpdateincludesUidsInput | string[]
    prerequisiteUids?: BundleUpdateprerequisiteUidsInput | string[]
    upsellUids?: BundleUpdateupsellUidsInput | string[]
    allowedFacets?: BundleUpdateallowedFacetsInput | string[]
    clientPrecondition?: StringFieldUpdateOperationsInput | string
    externalCosts?: StringFieldUpdateOperationsInput | string
    retainerUpsellUid?: NullableStringFieldUpdateOperationsInput | string | null
    pwaRetentionHook?: StringFieldUpdateOperationsInput | string
    lifecycleStage?: EnumLifecycleStageFieldUpdateOperationsInput | $Enums.LifecycleStage
    replacedByUid?: NullableStringFieldUpdateOperationsInput | string | null
    versionAdded?: StringFieldUpdateOperationsInput | string
    reviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bridges?: NicheSolutionBridgeUpdateManyWithoutBundleNestedInput
  }

  export type BundleUncheckedUpdateInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primaryParentUid?: StringFieldUpdateOperationsInput | string
    secondaryParentUids?: BundleUpdatesecondaryParentUidsInput | string[]
    treePath?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semanticSummary?: StringFieldUpdateOperationsInput | string
    synonyms?: BundleUpdatesynonymsInput | string[]
    negativeKeywords?: BundleUpdatenegativeKeywordsInput | string[]
    artifact?: StringFieldUpdateOperationsInput | string
    kpi?: StringFieldUpdateOperationsInput | string
    pricingModel?: StringFieldUpdateOperationsInput | string
    tier?: StringFieldUpdateOperationsInput | string
    passThroughCost?: IntFieldUpdateOperationsInput | number
    aiValueBase?: IntFieldUpdateOperationsInput | number
    requiredPrerequisiteUid?: NullableStringFieldUpdateOperationsInput | string | null
    includesUids?: BundleUpdateincludesUidsInput | string[]
    prerequisiteUids?: BundleUpdateprerequisiteUidsInput | string[]
    upsellUids?: BundleUpdateupsellUidsInput | string[]
    allowedFacets?: BundleUpdateallowedFacetsInput | string[]
    clientPrecondition?: StringFieldUpdateOperationsInput | string
    externalCosts?: StringFieldUpdateOperationsInput | string
    retainerUpsellUid?: NullableStringFieldUpdateOperationsInput | string | null
    pwaRetentionHook?: StringFieldUpdateOperationsInput | string
    lifecycleStage?: EnumLifecycleStageFieldUpdateOperationsInput | $Enums.LifecycleStage
    replacedByUid?: NullableStringFieldUpdateOperationsInput | string | null
    versionAdded?: StringFieldUpdateOperationsInput | string
    reviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bridges?: NicheSolutionBridgeUncheckedUpdateManyWithoutBundleNestedInput
  }

  export type BundleCreateManyInput = {
    uid: string
    primaryParentUid: string
    secondaryParentUids?: BundleCreatesecondaryParentUidsInput | string[]
    treePath: string
    slug: string
    title: string
    semanticSummary: string
    synonyms?: BundleCreatesynonymsInput | string[]
    negativeKeywords?: BundleCreatenegativeKeywordsInput | string[]
    artifact: string
    kpi: string
    pricingModel?: string
    tier?: string
    passThroughCost?: number
    aiValueBase?: number
    requiredPrerequisiteUid?: string | null
    includesUids?: BundleCreateincludesUidsInput | string[]
    prerequisiteUids?: BundleCreateprerequisiteUidsInput | string[]
    upsellUids?: BundleCreateupsellUidsInput | string[]
    allowedFacets?: BundleCreateallowedFacetsInput | string[]
    clientPrecondition: string
    externalCosts: string
    retainerUpsellUid?: string | null
    pwaRetentionHook: string
    lifecycleStage?: $Enums.LifecycleStage
    replacedByUid?: string | null
    versionAdded?: string
    reviewDate?: string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BundleUpdateManyMutationInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primaryParentUid?: StringFieldUpdateOperationsInput | string
    secondaryParentUids?: BundleUpdatesecondaryParentUidsInput | string[]
    treePath?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semanticSummary?: StringFieldUpdateOperationsInput | string
    synonyms?: BundleUpdatesynonymsInput | string[]
    negativeKeywords?: BundleUpdatenegativeKeywordsInput | string[]
    artifact?: StringFieldUpdateOperationsInput | string
    kpi?: StringFieldUpdateOperationsInput | string
    pricingModel?: StringFieldUpdateOperationsInput | string
    tier?: StringFieldUpdateOperationsInput | string
    passThroughCost?: IntFieldUpdateOperationsInput | number
    aiValueBase?: IntFieldUpdateOperationsInput | number
    requiredPrerequisiteUid?: NullableStringFieldUpdateOperationsInput | string | null
    includesUids?: BundleUpdateincludesUidsInput | string[]
    prerequisiteUids?: BundleUpdateprerequisiteUidsInput | string[]
    upsellUids?: BundleUpdateupsellUidsInput | string[]
    allowedFacets?: BundleUpdateallowedFacetsInput | string[]
    clientPrecondition?: StringFieldUpdateOperationsInput | string
    externalCosts?: StringFieldUpdateOperationsInput | string
    retainerUpsellUid?: NullableStringFieldUpdateOperationsInput | string | null
    pwaRetentionHook?: StringFieldUpdateOperationsInput | string
    lifecycleStage?: EnumLifecycleStageFieldUpdateOperationsInput | $Enums.LifecycleStage
    replacedByUid?: NullableStringFieldUpdateOperationsInput | string | null
    versionAdded?: StringFieldUpdateOperationsInput | string
    reviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BundleUncheckedUpdateManyInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primaryParentUid?: StringFieldUpdateOperationsInput | string
    secondaryParentUids?: BundleUpdatesecondaryParentUidsInput | string[]
    treePath?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semanticSummary?: StringFieldUpdateOperationsInput | string
    synonyms?: BundleUpdatesynonymsInput | string[]
    negativeKeywords?: BundleUpdatenegativeKeywordsInput | string[]
    artifact?: StringFieldUpdateOperationsInput | string
    kpi?: StringFieldUpdateOperationsInput | string
    pricingModel?: StringFieldUpdateOperationsInput | string
    tier?: StringFieldUpdateOperationsInput | string
    passThroughCost?: IntFieldUpdateOperationsInput | number
    aiValueBase?: IntFieldUpdateOperationsInput | number
    requiredPrerequisiteUid?: NullableStringFieldUpdateOperationsInput | string | null
    includesUids?: BundleUpdateincludesUidsInput | string[]
    prerequisiteUids?: BundleUpdateprerequisiteUidsInput | string[]
    upsellUids?: BundleUpdateupsellUidsInput | string[]
    allowedFacets?: BundleUpdateallowedFacetsInput | string[]
    clientPrecondition?: StringFieldUpdateOperationsInput | string
    externalCosts?: StringFieldUpdateOperationsInput | string
    retainerUpsellUid?: NullableStringFieldUpdateOperationsInput | string | null
    pwaRetentionHook?: StringFieldUpdateOperationsInput | string
    lifecycleStage?: EnumLifecycleStageFieldUpdateOperationsInput | $Enums.LifecycleStage
    replacedByUid?: NullableStringFieldUpdateOperationsInput | string | null
    versionAdded?: StringFieldUpdateOperationsInput | string
    reviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IndustryNodeCreateInput = {
    uid: string
    parentUid?: string | null
    level?: number
    slug: string
    title: string
    facetCode: string
    complexityMultiplier?: number
    checkRange?: string | null
    marginRange?: string | null
    peakSeason?: string | null
    complianceRules: string
    mainPain: string
    scopeOut?: string | null
    routingRule?: string | null
    entryBundles?: IndustryNodeCreateentryBundlesInput | string[]
    aiHookTitle?: string | null
    qualifierQuestions?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    bridges?: NicheSolutionBridgeCreateNestedManyWithoutIndustryInput
  }

  export type IndustryNodeUncheckedCreateInput = {
    uid: string
    parentUid?: string | null
    level?: number
    slug: string
    title: string
    facetCode: string
    complexityMultiplier?: number
    checkRange?: string | null
    marginRange?: string | null
    peakSeason?: string | null
    complianceRules: string
    mainPain: string
    scopeOut?: string | null
    routingRule?: string | null
    entryBundles?: IndustryNodeCreateentryBundlesInput | string[]
    aiHookTitle?: string | null
    qualifierQuestions?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    bridges?: NicheSolutionBridgeUncheckedCreateNestedManyWithoutIndustryInput
  }

  export type IndustryNodeUpdateInput = {
    uid?: StringFieldUpdateOperationsInput | string
    parentUid?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    facetCode?: StringFieldUpdateOperationsInput | string
    complexityMultiplier?: FloatFieldUpdateOperationsInput | number
    checkRange?: NullableStringFieldUpdateOperationsInput | string | null
    marginRange?: NullableStringFieldUpdateOperationsInput | string | null
    peakSeason?: NullableStringFieldUpdateOperationsInput | string | null
    complianceRules?: StringFieldUpdateOperationsInput | string
    mainPain?: StringFieldUpdateOperationsInput | string
    scopeOut?: NullableStringFieldUpdateOperationsInput | string | null
    routingRule?: NullableStringFieldUpdateOperationsInput | string | null
    entryBundles?: IndustryNodeUpdateentryBundlesInput | string[]
    aiHookTitle?: NullableStringFieldUpdateOperationsInput | string | null
    qualifierQuestions?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bridges?: NicheSolutionBridgeUpdateManyWithoutIndustryNestedInput
  }

  export type IndustryNodeUncheckedUpdateInput = {
    uid?: StringFieldUpdateOperationsInput | string
    parentUid?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    facetCode?: StringFieldUpdateOperationsInput | string
    complexityMultiplier?: FloatFieldUpdateOperationsInput | number
    checkRange?: NullableStringFieldUpdateOperationsInput | string | null
    marginRange?: NullableStringFieldUpdateOperationsInput | string | null
    peakSeason?: NullableStringFieldUpdateOperationsInput | string | null
    complianceRules?: StringFieldUpdateOperationsInput | string
    mainPain?: StringFieldUpdateOperationsInput | string
    scopeOut?: NullableStringFieldUpdateOperationsInput | string | null
    routingRule?: NullableStringFieldUpdateOperationsInput | string | null
    entryBundles?: IndustryNodeUpdateentryBundlesInput | string[]
    aiHookTitle?: NullableStringFieldUpdateOperationsInput | string | null
    qualifierQuestions?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bridges?: NicheSolutionBridgeUncheckedUpdateManyWithoutIndustryNestedInput
  }

  export type IndustryNodeCreateManyInput = {
    uid: string
    parentUid?: string | null
    level?: number
    slug: string
    title: string
    facetCode: string
    complexityMultiplier?: number
    checkRange?: string | null
    marginRange?: string | null
    peakSeason?: string | null
    complianceRules: string
    mainPain: string
    scopeOut?: string | null
    routingRule?: string | null
    entryBundles?: IndustryNodeCreateentryBundlesInput | string[]
    aiHookTitle?: string | null
    qualifierQuestions?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type IndustryNodeUpdateManyMutationInput = {
    uid?: StringFieldUpdateOperationsInput | string
    parentUid?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    facetCode?: StringFieldUpdateOperationsInput | string
    complexityMultiplier?: FloatFieldUpdateOperationsInput | number
    checkRange?: NullableStringFieldUpdateOperationsInput | string | null
    marginRange?: NullableStringFieldUpdateOperationsInput | string | null
    peakSeason?: NullableStringFieldUpdateOperationsInput | string | null
    complianceRules?: StringFieldUpdateOperationsInput | string
    mainPain?: StringFieldUpdateOperationsInput | string
    scopeOut?: NullableStringFieldUpdateOperationsInput | string | null
    routingRule?: NullableStringFieldUpdateOperationsInput | string | null
    entryBundles?: IndustryNodeUpdateentryBundlesInput | string[]
    aiHookTitle?: NullableStringFieldUpdateOperationsInput | string | null
    qualifierQuestions?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IndustryNodeUncheckedUpdateManyInput = {
    uid?: StringFieldUpdateOperationsInput | string
    parentUid?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    facetCode?: StringFieldUpdateOperationsInput | string
    complexityMultiplier?: FloatFieldUpdateOperationsInput | number
    checkRange?: NullableStringFieldUpdateOperationsInput | string | null
    marginRange?: NullableStringFieldUpdateOperationsInput | string | null
    peakSeason?: NullableStringFieldUpdateOperationsInput | string | null
    complianceRules?: StringFieldUpdateOperationsInput | string
    mainPain?: StringFieldUpdateOperationsInput | string
    scopeOut?: NullableStringFieldUpdateOperationsInput | string | null
    routingRule?: NullableStringFieldUpdateOperationsInput | string | null
    entryBundles?: IndustryNodeUpdateentryBundlesInput | string[]
    aiHookTitle?: NullableStringFieldUpdateOperationsInput | string | null
    qualifierQuestions?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NicheSolutionBridgeCreateInput = {
    id?: string
    staticH1: string
    directAnswerBlock: string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: boolean
    indexStatus?: $Enums.IndexStatus
    rolloutBatch?: number
    publishedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    industry: IndustryNodeCreateNestedOneWithoutBridgesInput
    bundle?: BundleCreateNestedOneWithoutBridgesInput
    service?: TaxonomyNodeCreateNestedOneWithoutBridgesInput
  }

  export type NicheSolutionBridgeUncheckedCreateInput = {
    id?: string
    industryUid: string
    bundleUid?: string | null
    serviceUid?: string | null
    staticH1: string
    directAnswerBlock: string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: boolean
    indexStatus?: $Enums.IndexStatus
    rolloutBatch?: number
    publishedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NicheSolutionBridgeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    industry?: IndustryNodeUpdateOneRequiredWithoutBridgesNestedInput
    bundle?: BundleUpdateOneWithoutBridgesNestedInput
    service?: TaxonomyNodeUpdateOneWithoutBridgesNestedInput
  }

  export type NicheSolutionBridgeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    industryUid?: StringFieldUpdateOperationsInput | string
    bundleUid?: NullableStringFieldUpdateOperationsInput | string | null
    serviceUid?: NullableStringFieldUpdateOperationsInput | string | null
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NicheSolutionBridgeCreateManyInput = {
    id?: string
    industryUid: string
    bundleUid?: string | null
    serviceUid?: string | null
    staticH1: string
    directAnswerBlock: string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: boolean
    indexStatus?: $Enums.IndexStatus
    rolloutBatch?: number
    publishedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NicheSolutionBridgeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NicheSolutionBridgeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    industryUid?: StringFieldUpdateOperationsInput | string
    bundleUid?: NullableStringFieldUpdateOperationsInput | string | null
    serviceUid?: NullableStringFieldUpdateOperationsInput | string | null
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderCreateInput = {
    id?: string
    clientName?: string | null
    clientPhone: string
    clientEmail?: string | null
    scaleTier?: $Enums.ScaleTier
    infraStage?: $Enums.InfraStage
    industryUid?: string | null
    itemsJson: JsonNullValueInput | InputJsonValue
    totalAmountRub: number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    user?: UserCreateNestedOneWithoutOrdersInput
  }

  export type OrderUncheckedCreateInput = {
    id?: string
    userId?: string | null
    clientName?: string | null
    clientPhone: string
    clientEmail?: string | null
    scaleTier?: $Enums.ScaleTier
    infraStage?: $Enums.InfraStage
    industryUid?: string | null
    itemsJson: JsonNullValueInput | InputJsonValue
    totalAmountRub: number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrderUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    clientPhone?: StringFieldUpdateOperationsInput | string
    clientEmail?: NullableStringFieldUpdateOperationsInput | string | null
    scaleTier?: EnumScaleTierFieldUpdateOperationsInput | $Enums.ScaleTier
    infraStage?: EnumInfraStageFieldUpdateOperationsInput | $Enums.InfraStage
    industryUid?: NullableStringFieldUpdateOperationsInput | string | null
    itemsJson?: JsonNullValueInput | InputJsonValue
    totalAmountRub?: IntFieldUpdateOperationsInput | number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneWithoutOrdersNestedInput
  }

  export type OrderUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    clientPhone?: StringFieldUpdateOperationsInput | string
    clientEmail?: NullableStringFieldUpdateOperationsInput | string | null
    scaleTier?: EnumScaleTierFieldUpdateOperationsInput | $Enums.ScaleTier
    infraStage?: EnumInfraStageFieldUpdateOperationsInput | $Enums.InfraStage
    industryUid?: NullableStringFieldUpdateOperationsInput | string | null
    itemsJson?: JsonNullValueInput | InputJsonValue
    totalAmountRub?: IntFieldUpdateOperationsInput | number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderCreateManyInput = {
    id?: string
    userId?: string | null
    clientName?: string | null
    clientPhone: string
    clientEmail?: string | null
    scaleTier?: $Enums.ScaleTier
    infraStage?: $Enums.InfraStage
    industryUid?: string | null
    itemsJson: JsonNullValueInput | InputJsonValue
    totalAmountRub: number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrderUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    clientPhone?: StringFieldUpdateOperationsInput | string
    clientEmail?: NullableStringFieldUpdateOperationsInput | string | null
    scaleTier?: EnumScaleTierFieldUpdateOperationsInput | $Enums.ScaleTier
    infraStage?: EnumInfraStageFieldUpdateOperationsInput | $Enums.InfraStage
    industryUid?: NullableStringFieldUpdateOperationsInput | string | null
    itemsJson?: JsonNullValueInput | InputJsonValue
    totalAmountRub?: IntFieldUpdateOperationsInput | number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    clientPhone?: StringFieldUpdateOperationsInput | string
    clientEmail?: NullableStringFieldUpdateOperationsInput | string | null
    scaleTier?: EnumScaleTierFieldUpdateOperationsInput | $Enums.ScaleTier
    infraStage?: EnumInfraStageFieldUpdateOperationsInput | $Enums.InfraStage
    industryUid?: NullableStringFieldUpdateOperationsInput | string | null
    itemsJson?: JsonNullValueInput | InputJsonValue
    totalAmountRub?: IntFieldUpdateOperationsInput | number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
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

  export type OrderListRelationFilter = {
    every?: OrderWhereInput
    some?: OrderWhereInput
    none?: OrderWhereInput
  }

  export type AccountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OrderOrderByRelationAggregateInput = {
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

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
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

  export type EnumNodeTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.NodeType | EnumNodeTypeFieldRefInput<$PrismaModel>
    in?: $Enums.NodeType[] | ListEnumNodeTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.NodeType[] | ListEnumNodeTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumNodeTypeFilter<$PrismaModel> | $Enums.NodeType
  }

  export type EnumLifecycleStageFilter<$PrismaModel = never> = {
    equals?: $Enums.LifecycleStage | EnumLifecycleStageFieldRefInput<$PrismaModel>
    in?: $Enums.LifecycleStage[] | ListEnumLifecycleStageFieldRefInput<$PrismaModel>
    notIn?: $Enums.LifecycleStage[] | ListEnumLifecycleStageFieldRefInput<$PrismaModel>
    not?: NestedEnumLifecycleStageFilter<$PrismaModel> | $Enums.LifecycleStage
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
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

  export type NicheSolutionBridgeListRelationFilter = {
    every?: NicheSolutionBridgeWhereInput
    some?: NicheSolutionBridgeWhereInput
    none?: NicheSolutionBridgeWhereInput
  }

  export type NicheSolutionBridgeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TaxonomyNodeCountOrderByAggregateInput = {
    uid?: SortOrder
    primaryParentUid?: SortOrder
    secondaryParentUids?: SortOrder
    treePath?: SortOrder
    level?: SortOrder
    nodeType?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semanticSummary?: SortOrder
    synonyms?: SortOrder
    negativeKeywords?: SortOrder
    artifact?: SortOrder
    kpi?: SortOrder
    pricingModel?: SortOrder
    tier?: SortOrder
    startPriceRub?: SortOrder
    allowedFacets?: SortOrder
    prerequisiteUids?: SortOrder
    upsellUids?: SortOrder
    versionAdded?: SortOrder
    lifecycleStage?: SortOrder
    replacedByUid?: SortOrder
    reviewDate?: SortOrder
    seoContentJson?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TaxonomyNodeAvgOrderByAggregateInput = {
    level?: SortOrder
    startPriceRub?: SortOrder
  }

  export type TaxonomyNodeMaxOrderByAggregateInput = {
    uid?: SortOrder
    primaryParentUid?: SortOrder
    treePath?: SortOrder
    level?: SortOrder
    nodeType?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semanticSummary?: SortOrder
    artifact?: SortOrder
    kpi?: SortOrder
    pricingModel?: SortOrder
    tier?: SortOrder
    startPriceRub?: SortOrder
    versionAdded?: SortOrder
    lifecycleStage?: SortOrder
    replacedByUid?: SortOrder
    reviewDate?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TaxonomyNodeMinOrderByAggregateInput = {
    uid?: SortOrder
    primaryParentUid?: SortOrder
    treePath?: SortOrder
    level?: SortOrder
    nodeType?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semanticSummary?: SortOrder
    artifact?: SortOrder
    kpi?: SortOrder
    pricingModel?: SortOrder
    tier?: SortOrder
    startPriceRub?: SortOrder
    versionAdded?: SortOrder
    lifecycleStage?: SortOrder
    replacedByUid?: SortOrder
    reviewDate?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TaxonomyNodeSumOrderByAggregateInput = {
    level?: SortOrder
    startPriceRub?: SortOrder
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

  export type EnumNodeTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NodeType | EnumNodeTypeFieldRefInput<$PrismaModel>
    in?: $Enums.NodeType[] | ListEnumNodeTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.NodeType[] | ListEnumNodeTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumNodeTypeWithAggregatesFilter<$PrismaModel> | $Enums.NodeType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumNodeTypeFilter<$PrismaModel>
    _max?: NestedEnumNodeTypeFilter<$PrismaModel>
  }

  export type EnumLifecycleStageWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LifecycleStage | EnumLifecycleStageFieldRefInput<$PrismaModel>
    in?: $Enums.LifecycleStage[] | ListEnumLifecycleStageFieldRefInput<$PrismaModel>
    notIn?: $Enums.LifecycleStage[] | ListEnumLifecycleStageFieldRefInput<$PrismaModel>
    not?: NestedEnumLifecycleStageWithAggregatesFilter<$PrismaModel> | $Enums.LifecycleStage
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLifecycleStageFilter<$PrismaModel>
    _max?: NestedEnumLifecycleStageFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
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
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type BundleCountOrderByAggregateInput = {
    uid?: SortOrder
    primaryParentUid?: SortOrder
    secondaryParentUids?: SortOrder
    treePath?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semanticSummary?: SortOrder
    synonyms?: SortOrder
    negativeKeywords?: SortOrder
    artifact?: SortOrder
    kpi?: SortOrder
    pricingModel?: SortOrder
    tier?: SortOrder
    passThroughCost?: SortOrder
    aiValueBase?: SortOrder
    requiredPrerequisiteUid?: SortOrder
    includesUids?: SortOrder
    prerequisiteUids?: SortOrder
    upsellUids?: SortOrder
    allowedFacets?: SortOrder
    clientPrecondition?: SortOrder
    externalCosts?: SortOrder
    retainerUpsellUid?: SortOrder
    pwaRetentionHook?: SortOrder
    lifecycleStage?: SortOrder
    replacedByUid?: SortOrder
    versionAdded?: SortOrder
    reviewDate?: SortOrder
    seoContentJson?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BundleAvgOrderByAggregateInput = {
    passThroughCost?: SortOrder
    aiValueBase?: SortOrder
  }

  export type BundleMaxOrderByAggregateInput = {
    uid?: SortOrder
    primaryParentUid?: SortOrder
    treePath?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semanticSummary?: SortOrder
    artifact?: SortOrder
    kpi?: SortOrder
    pricingModel?: SortOrder
    tier?: SortOrder
    passThroughCost?: SortOrder
    aiValueBase?: SortOrder
    requiredPrerequisiteUid?: SortOrder
    clientPrecondition?: SortOrder
    externalCosts?: SortOrder
    retainerUpsellUid?: SortOrder
    pwaRetentionHook?: SortOrder
    lifecycleStage?: SortOrder
    replacedByUid?: SortOrder
    versionAdded?: SortOrder
    reviewDate?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BundleMinOrderByAggregateInput = {
    uid?: SortOrder
    primaryParentUid?: SortOrder
    treePath?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    semanticSummary?: SortOrder
    artifact?: SortOrder
    kpi?: SortOrder
    pricingModel?: SortOrder
    tier?: SortOrder
    passThroughCost?: SortOrder
    aiValueBase?: SortOrder
    requiredPrerequisiteUid?: SortOrder
    clientPrecondition?: SortOrder
    externalCosts?: SortOrder
    retainerUpsellUid?: SortOrder
    pwaRetentionHook?: SortOrder
    lifecycleStage?: SortOrder
    replacedByUid?: SortOrder
    versionAdded?: SortOrder
    reviewDate?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BundleSumOrderByAggregateInput = {
    passThroughCost?: SortOrder
    aiValueBase?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type IndustryNodeCountOrderByAggregateInput = {
    uid?: SortOrder
    parentUid?: SortOrder
    level?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    facetCode?: SortOrder
    complexityMultiplier?: SortOrder
    checkRange?: SortOrder
    marginRange?: SortOrder
    peakSeason?: SortOrder
    complianceRules?: SortOrder
    mainPain?: SortOrder
    scopeOut?: SortOrder
    routingRule?: SortOrder
    entryBundles?: SortOrder
    aiHookTitle?: SortOrder
    qualifierQuestions?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IndustryNodeAvgOrderByAggregateInput = {
    level?: SortOrder
    complexityMultiplier?: SortOrder
  }

  export type IndustryNodeMaxOrderByAggregateInput = {
    uid?: SortOrder
    parentUid?: SortOrder
    level?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    facetCode?: SortOrder
    complexityMultiplier?: SortOrder
    checkRange?: SortOrder
    marginRange?: SortOrder
    peakSeason?: SortOrder
    complianceRules?: SortOrder
    mainPain?: SortOrder
    scopeOut?: SortOrder
    routingRule?: SortOrder
    aiHookTitle?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IndustryNodeMinOrderByAggregateInput = {
    uid?: SortOrder
    parentUid?: SortOrder
    level?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    facetCode?: SortOrder
    complexityMultiplier?: SortOrder
    checkRange?: SortOrder
    marginRange?: SortOrder
    peakSeason?: SortOrder
    complianceRules?: SortOrder
    mainPain?: SortOrder
    scopeOut?: SortOrder
    routingRule?: SortOrder
    aiHookTitle?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IndustryNodeSumOrderByAggregateInput = {
    level?: SortOrder
    complexityMultiplier?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type EnumIndexStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.IndexStatus | EnumIndexStatusFieldRefInput<$PrismaModel>
    in?: $Enums.IndexStatus[] | ListEnumIndexStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.IndexStatus[] | ListEnumIndexStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumIndexStatusFilter<$PrismaModel> | $Enums.IndexStatus
  }

  export type IndustryNodeScalarRelationFilter = {
    is?: IndustryNodeWhereInput
    isNot?: IndustryNodeWhereInput
  }

  export type BundleNullableScalarRelationFilter = {
    is?: BundleWhereInput | null
    isNot?: BundleWhereInput | null
  }

  export type TaxonomyNodeNullableScalarRelationFilter = {
    is?: TaxonomyNodeWhereInput | null
    isNot?: TaxonomyNodeWhereInput | null
  }

  export type NicheSolutionBridgeIndustryUidBundleUidCompoundUniqueInput = {
    industryUid: string
    bundleUid: string
  }

  export type NicheSolutionBridgeIndustryUidServiceUidCompoundUniqueInput = {
    industryUid: string
    serviceUid: string
  }

  export type NicheSolutionBridgeCountOrderByAggregateInput = {
    id?: SortOrder
    industryUid?: SortOrder
    bundleUid?: SortOrder
    serviceUid?: SortOrder
    staticH1?: SortOrder
    directAnswerBlock?: SortOrder
    faqJson?: SortOrder
    complianceChecked?: SortOrder
    indexStatus?: SortOrder
    rolloutBatch?: SortOrder
    publishedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type NicheSolutionBridgeAvgOrderByAggregateInput = {
    rolloutBatch?: SortOrder
  }

  export type NicheSolutionBridgeMaxOrderByAggregateInput = {
    id?: SortOrder
    industryUid?: SortOrder
    bundleUid?: SortOrder
    serviceUid?: SortOrder
    staticH1?: SortOrder
    directAnswerBlock?: SortOrder
    complianceChecked?: SortOrder
    indexStatus?: SortOrder
    rolloutBatch?: SortOrder
    publishedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type NicheSolutionBridgeMinOrderByAggregateInput = {
    id?: SortOrder
    industryUid?: SortOrder
    bundleUid?: SortOrder
    serviceUid?: SortOrder
    staticH1?: SortOrder
    directAnswerBlock?: SortOrder
    complianceChecked?: SortOrder
    indexStatus?: SortOrder
    rolloutBatch?: SortOrder
    publishedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type NicheSolutionBridgeSumOrderByAggregateInput = {
    rolloutBatch?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type EnumIndexStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.IndexStatus | EnumIndexStatusFieldRefInput<$PrismaModel>
    in?: $Enums.IndexStatus[] | ListEnumIndexStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.IndexStatus[] | ListEnumIndexStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumIndexStatusWithAggregatesFilter<$PrismaModel> | $Enums.IndexStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumIndexStatusFilter<$PrismaModel>
    _max?: NestedEnumIndexStatusFilter<$PrismaModel>
  }

  export type EnumScaleTierFilter<$PrismaModel = never> = {
    equals?: $Enums.ScaleTier | EnumScaleTierFieldRefInput<$PrismaModel>
    in?: $Enums.ScaleTier[] | ListEnumScaleTierFieldRefInput<$PrismaModel>
    notIn?: $Enums.ScaleTier[] | ListEnumScaleTierFieldRefInput<$PrismaModel>
    not?: NestedEnumScaleTierFilter<$PrismaModel> | $Enums.ScaleTier
  }

  export type EnumInfraStageFilter<$PrismaModel = never> = {
    equals?: $Enums.InfraStage | EnumInfraStageFieldRefInput<$PrismaModel>
    in?: $Enums.InfraStage[] | ListEnumInfraStageFieldRefInput<$PrismaModel>
    notIn?: $Enums.InfraStage[] | ListEnumInfraStageFieldRefInput<$PrismaModel>
    not?: NestedEnumInfraStageFilter<$PrismaModel> | $Enums.InfraStage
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

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type OrderCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    clientName?: SortOrder
    clientPhone?: SortOrder
    clientEmail?: SortOrder
    scaleTier?: SortOrder
    infraStage?: SortOrder
    industryUid?: SortOrder
    itemsJson?: SortOrder
    totalAmountRub?: SortOrder
    attributionJson?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrderAvgOrderByAggregateInput = {
    totalAmountRub?: SortOrder
  }

  export type OrderMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    clientName?: SortOrder
    clientPhone?: SortOrder
    clientEmail?: SortOrder
    scaleTier?: SortOrder
    infraStage?: SortOrder
    industryUid?: SortOrder
    totalAmountRub?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrderMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    clientName?: SortOrder
    clientPhone?: SortOrder
    clientEmail?: SortOrder
    scaleTier?: SortOrder
    infraStage?: SortOrder
    industryUid?: SortOrder
    totalAmountRub?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrderSumOrderByAggregateInput = {
    totalAmountRub?: SortOrder
  }

  export type EnumScaleTierWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ScaleTier | EnumScaleTierFieldRefInput<$PrismaModel>
    in?: $Enums.ScaleTier[] | ListEnumScaleTierFieldRefInput<$PrismaModel>
    notIn?: $Enums.ScaleTier[] | ListEnumScaleTierFieldRefInput<$PrismaModel>
    not?: NestedEnumScaleTierWithAggregatesFilter<$PrismaModel> | $Enums.ScaleTier
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumScaleTierFilter<$PrismaModel>
    _max?: NestedEnumScaleTierFilter<$PrismaModel>
  }

  export type EnumInfraStageWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InfraStage | EnumInfraStageFieldRefInput<$PrismaModel>
    in?: $Enums.InfraStage[] | ListEnumInfraStageFieldRefInput<$PrismaModel>
    notIn?: $Enums.InfraStage[] | ListEnumInfraStageFieldRefInput<$PrismaModel>
    not?: NestedEnumInfraStageWithAggregatesFilter<$PrismaModel> | $Enums.InfraStage
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInfraStageFilter<$PrismaModel>
    _max?: NestedEnumInfraStageFilter<$PrismaModel>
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

  export type UserCreateNestedOneWithoutAccountsInput = {
    create?: XOR<UserCreateWithoutAccountsInput, UserUncheckedCreateWithoutAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAccountsInput
    connect?: UserWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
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

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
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

  export type OrderCreateNestedManyWithoutUserInput = {
    create?: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput> | OrderCreateWithoutUserInput[] | OrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutUserInput | OrderCreateOrConnectWithoutUserInput[]
    createMany?: OrderCreateManyUserInputEnvelope
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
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

  export type OrderUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput> | OrderCreateWithoutUserInput[] | OrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutUserInput | OrderCreateOrConnectWithoutUserInput[]
    createMany?: OrderCreateManyUserInputEnvelope
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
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

  export type OrderUpdateManyWithoutUserNestedInput = {
    create?: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput> | OrderCreateWithoutUserInput[] | OrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutUserInput | OrderCreateOrConnectWithoutUserInput[]
    upsert?: OrderUpsertWithWhereUniqueWithoutUserInput | OrderUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OrderCreateManyUserInputEnvelope
    set?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    disconnect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    delete?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    update?: OrderUpdateWithWhereUniqueWithoutUserInput | OrderUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OrderUpdateManyWithWhereWithoutUserInput | OrderUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OrderScalarWhereInput | OrderScalarWhereInput[]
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

  export type OrderUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput> | OrderCreateWithoutUserInput[] | OrderUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutUserInput | OrderCreateOrConnectWithoutUserInput[]
    upsert?: OrderUpsertWithWhereUniqueWithoutUserInput | OrderUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OrderCreateManyUserInputEnvelope
    set?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    disconnect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    delete?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    update?: OrderUpdateWithWhereUniqueWithoutUserInput | OrderUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OrderUpdateManyWithWhereWithoutUserInput | OrderUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OrderScalarWhereInput | OrderScalarWhereInput[]
  }

  export type TaxonomyNodeCreatesecondaryParentUidsInput = {
    set: string[]
  }

  export type TaxonomyNodeCreatesynonymsInput = {
    set: string[]
  }

  export type TaxonomyNodeCreatenegativeKeywordsInput = {
    set: string[]
  }

  export type TaxonomyNodeCreateallowedFacetsInput = {
    set: string[]
  }

  export type TaxonomyNodeCreateprerequisiteUidsInput = {
    set: string[]
  }

  export type TaxonomyNodeCreateupsellUidsInput = {
    set: string[]
  }

  export type NicheSolutionBridgeCreateNestedManyWithoutServiceInput = {
    create?: XOR<NicheSolutionBridgeCreateWithoutServiceInput, NicheSolutionBridgeUncheckedCreateWithoutServiceInput> | NicheSolutionBridgeCreateWithoutServiceInput[] | NicheSolutionBridgeUncheckedCreateWithoutServiceInput[]
    connectOrCreate?: NicheSolutionBridgeCreateOrConnectWithoutServiceInput | NicheSolutionBridgeCreateOrConnectWithoutServiceInput[]
    createMany?: NicheSolutionBridgeCreateManyServiceInputEnvelope
    connect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
  }

  export type NicheSolutionBridgeUncheckedCreateNestedManyWithoutServiceInput = {
    create?: XOR<NicheSolutionBridgeCreateWithoutServiceInput, NicheSolutionBridgeUncheckedCreateWithoutServiceInput> | NicheSolutionBridgeCreateWithoutServiceInput[] | NicheSolutionBridgeUncheckedCreateWithoutServiceInput[]
    connectOrCreate?: NicheSolutionBridgeCreateOrConnectWithoutServiceInput | NicheSolutionBridgeCreateOrConnectWithoutServiceInput[]
    createMany?: NicheSolutionBridgeCreateManyServiceInputEnvelope
    connect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
  }

  export type TaxonomyNodeUpdatesecondaryParentUidsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumNodeTypeFieldUpdateOperationsInput = {
    set?: $Enums.NodeType
  }

  export type TaxonomyNodeUpdatesynonymsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type TaxonomyNodeUpdatenegativeKeywordsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type TaxonomyNodeUpdateallowedFacetsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type TaxonomyNodeUpdateprerequisiteUidsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type TaxonomyNodeUpdateupsellUidsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type EnumLifecycleStageFieldUpdateOperationsInput = {
    set?: $Enums.LifecycleStage
  }

  export type NicheSolutionBridgeUpdateManyWithoutServiceNestedInput = {
    create?: XOR<NicheSolutionBridgeCreateWithoutServiceInput, NicheSolutionBridgeUncheckedCreateWithoutServiceInput> | NicheSolutionBridgeCreateWithoutServiceInput[] | NicheSolutionBridgeUncheckedCreateWithoutServiceInput[]
    connectOrCreate?: NicheSolutionBridgeCreateOrConnectWithoutServiceInput | NicheSolutionBridgeCreateOrConnectWithoutServiceInput[]
    upsert?: NicheSolutionBridgeUpsertWithWhereUniqueWithoutServiceInput | NicheSolutionBridgeUpsertWithWhereUniqueWithoutServiceInput[]
    createMany?: NicheSolutionBridgeCreateManyServiceInputEnvelope
    set?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    disconnect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    delete?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    connect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    update?: NicheSolutionBridgeUpdateWithWhereUniqueWithoutServiceInput | NicheSolutionBridgeUpdateWithWhereUniqueWithoutServiceInput[]
    updateMany?: NicheSolutionBridgeUpdateManyWithWhereWithoutServiceInput | NicheSolutionBridgeUpdateManyWithWhereWithoutServiceInput[]
    deleteMany?: NicheSolutionBridgeScalarWhereInput | NicheSolutionBridgeScalarWhereInput[]
  }

  export type NicheSolutionBridgeUncheckedUpdateManyWithoutServiceNestedInput = {
    create?: XOR<NicheSolutionBridgeCreateWithoutServiceInput, NicheSolutionBridgeUncheckedCreateWithoutServiceInput> | NicheSolutionBridgeCreateWithoutServiceInput[] | NicheSolutionBridgeUncheckedCreateWithoutServiceInput[]
    connectOrCreate?: NicheSolutionBridgeCreateOrConnectWithoutServiceInput | NicheSolutionBridgeCreateOrConnectWithoutServiceInput[]
    upsert?: NicheSolutionBridgeUpsertWithWhereUniqueWithoutServiceInput | NicheSolutionBridgeUpsertWithWhereUniqueWithoutServiceInput[]
    createMany?: NicheSolutionBridgeCreateManyServiceInputEnvelope
    set?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    disconnect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    delete?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    connect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    update?: NicheSolutionBridgeUpdateWithWhereUniqueWithoutServiceInput | NicheSolutionBridgeUpdateWithWhereUniqueWithoutServiceInput[]
    updateMany?: NicheSolutionBridgeUpdateManyWithWhereWithoutServiceInput | NicheSolutionBridgeUpdateManyWithWhereWithoutServiceInput[]
    deleteMany?: NicheSolutionBridgeScalarWhereInput | NicheSolutionBridgeScalarWhereInput[]
  }

  export type BundleCreatesecondaryParentUidsInput = {
    set: string[]
  }

  export type BundleCreatesynonymsInput = {
    set: string[]
  }

  export type BundleCreatenegativeKeywordsInput = {
    set: string[]
  }

  export type BundleCreateincludesUidsInput = {
    set: string[]
  }

  export type BundleCreateprerequisiteUidsInput = {
    set: string[]
  }

  export type BundleCreateupsellUidsInput = {
    set: string[]
  }

  export type BundleCreateallowedFacetsInput = {
    set: string[]
  }

  export type NicheSolutionBridgeCreateNestedManyWithoutBundleInput = {
    create?: XOR<NicheSolutionBridgeCreateWithoutBundleInput, NicheSolutionBridgeUncheckedCreateWithoutBundleInput> | NicheSolutionBridgeCreateWithoutBundleInput[] | NicheSolutionBridgeUncheckedCreateWithoutBundleInput[]
    connectOrCreate?: NicheSolutionBridgeCreateOrConnectWithoutBundleInput | NicheSolutionBridgeCreateOrConnectWithoutBundleInput[]
    createMany?: NicheSolutionBridgeCreateManyBundleInputEnvelope
    connect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
  }

  export type NicheSolutionBridgeUncheckedCreateNestedManyWithoutBundleInput = {
    create?: XOR<NicheSolutionBridgeCreateWithoutBundleInput, NicheSolutionBridgeUncheckedCreateWithoutBundleInput> | NicheSolutionBridgeCreateWithoutBundleInput[] | NicheSolutionBridgeUncheckedCreateWithoutBundleInput[]
    connectOrCreate?: NicheSolutionBridgeCreateOrConnectWithoutBundleInput | NicheSolutionBridgeCreateOrConnectWithoutBundleInput[]
    createMany?: NicheSolutionBridgeCreateManyBundleInputEnvelope
    connect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
  }

  export type BundleUpdatesecondaryParentUidsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type BundleUpdatesynonymsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type BundleUpdatenegativeKeywordsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type BundleUpdateincludesUidsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type BundleUpdateprerequisiteUidsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type BundleUpdateupsellUidsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type BundleUpdateallowedFacetsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type NicheSolutionBridgeUpdateManyWithoutBundleNestedInput = {
    create?: XOR<NicheSolutionBridgeCreateWithoutBundleInput, NicheSolutionBridgeUncheckedCreateWithoutBundleInput> | NicheSolutionBridgeCreateWithoutBundleInput[] | NicheSolutionBridgeUncheckedCreateWithoutBundleInput[]
    connectOrCreate?: NicheSolutionBridgeCreateOrConnectWithoutBundleInput | NicheSolutionBridgeCreateOrConnectWithoutBundleInput[]
    upsert?: NicheSolutionBridgeUpsertWithWhereUniqueWithoutBundleInput | NicheSolutionBridgeUpsertWithWhereUniqueWithoutBundleInput[]
    createMany?: NicheSolutionBridgeCreateManyBundleInputEnvelope
    set?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    disconnect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    delete?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    connect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    update?: NicheSolutionBridgeUpdateWithWhereUniqueWithoutBundleInput | NicheSolutionBridgeUpdateWithWhereUniqueWithoutBundleInput[]
    updateMany?: NicheSolutionBridgeUpdateManyWithWhereWithoutBundleInput | NicheSolutionBridgeUpdateManyWithWhereWithoutBundleInput[]
    deleteMany?: NicheSolutionBridgeScalarWhereInput | NicheSolutionBridgeScalarWhereInput[]
  }

  export type NicheSolutionBridgeUncheckedUpdateManyWithoutBundleNestedInput = {
    create?: XOR<NicheSolutionBridgeCreateWithoutBundleInput, NicheSolutionBridgeUncheckedCreateWithoutBundleInput> | NicheSolutionBridgeCreateWithoutBundleInput[] | NicheSolutionBridgeUncheckedCreateWithoutBundleInput[]
    connectOrCreate?: NicheSolutionBridgeCreateOrConnectWithoutBundleInput | NicheSolutionBridgeCreateOrConnectWithoutBundleInput[]
    upsert?: NicheSolutionBridgeUpsertWithWhereUniqueWithoutBundleInput | NicheSolutionBridgeUpsertWithWhereUniqueWithoutBundleInput[]
    createMany?: NicheSolutionBridgeCreateManyBundleInputEnvelope
    set?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    disconnect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    delete?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    connect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    update?: NicheSolutionBridgeUpdateWithWhereUniqueWithoutBundleInput | NicheSolutionBridgeUpdateWithWhereUniqueWithoutBundleInput[]
    updateMany?: NicheSolutionBridgeUpdateManyWithWhereWithoutBundleInput | NicheSolutionBridgeUpdateManyWithWhereWithoutBundleInput[]
    deleteMany?: NicheSolutionBridgeScalarWhereInput | NicheSolutionBridgeScalarWhereInput[]
  }

  export type IndustryNodeCreateentryBundlesInput = {
    set: string[]
  }

  export type NicheSolutionBridgeCreateNestedManyWithoutIndustryInput = {
    create?: XOR<NicheSolutionBridgeCreateWithoutIndustryInput, NicheSolutionBridgeUncheckedCreateWithoutIndustryInput> | NicheSolutionBridgeCreateWithoutIndustryInput[] | NicheSolutionBridgeUncheckedCreateWithoutIndustryInput[]
    connectOrCreate?: NicheSolutionBridgeCreateOrConnectWithoutIndustryInput | NicheSolutionBridgeCreateOrConnectWithoutIndustryInput[]
    createMany?: NicheSolutionBridgeCreateManyIndustryInputEnvelope
    connect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
  }

  export type NicheSolutionBridgeUncheckedCreateNestedManyWithoutIndustryInput = {
    create?: XOR<NicheSolutionBridgeCreateWithoutIndustryInput, NicheSolutionBridgeUncheckedCreateWithoutIndustryInput> | NicheSolutionBridgeCreateWithoutIndustryInput[] | NicheSolutionBridgeUncheckedCreateWithoutIndustryInput[]
    connectOrCreate?: NicheSolutionBridgeCreateOrConnectWithoutIndustryInput | NicheSolutionBridgeCreateOrConnectWithoutIndustryInput[]
    createMany?: NicheSolutionBridgeCreateManyIndustryInputEnvelope
    connect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type IndustryNodeUpdateentryBundlesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type NicheSolutionBridgeUpdateManyWithoutIndustryNestedInput = {
    create?: XOR<NicheSolutionBridgeCreateWithoutIndustryInput, NicheSolutionBridgeUncheckedCreateWithoutIndustryInput> | NicheSolutionBridgeCreateWithoutIndustryInput[] | NicheSolutionBridgeUncheckedCreateWithoutIndustryInput[]
    connectOrCreate?: NicheSolutionBridgeCreateOrConnectWithoutIndustryInput | NicheSolutionBridgeCreateOrConnectWithoutIndustryInput[]
    upsert?: NicheSolutionBridgeUpsertWithWhereUniqueWithoutIndustryInput | NicheSolutionBridgeUpsertWithWhereUniqueWithoutIndustryInput[]
    createMany?: NicheSolutionBridgeCreateManyIndustryInputEnvelope
    set?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    disconnect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    delete?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    connect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    update?: NicheSolutionBridgeUpdateWithWhereUniqueWithoutIndustryInput | NicheSolutionBridgeUpdateWithWhereUniqueWithoutIndustryInput[]
    updateMany?: NicheSolutionBridgeUpdateManyWithWhereWithoutIndustryInput | NicheSolutionBridgeUpdateManyWithWhereWithoutIndustryInput[]
    deleteMany?: NicheSolutionBridgeScalarWhereInput | NicheSolutionBridgeScalarWhereInput[]
  }

  export type NicheSolutionBridgeUncheckedUpdateManyWithoutIndustryNestedInput = {
    create?: XOR<NicheSolutionBridgeCreateWithoutIndustryInput, NicheSolutionBridgeUncheckedCreateWithoutIndustryInput> | NicheSolutionBridgeCreateWithoutIndustryInput[] | NicheSolutionBridgeUncheckedCreateWithoutIndustryInput[]
    connectOrCreate?: NicheSolutionBridgeCreateOrConnectWithoutIndustryInput | NicheSolutionBridgeCreateOrConnectWithoutIndustryInput[]
    upsert?: NicheSolutionBridgeUpsertWithWhereUniqueWithoutIndustryInput | NicheSolutionBridgeUpsertWithWhereUniqueWithoutIndustryInput[]
    createMany?: NicheSolutionBridgeCreateManyIndustryInputEnvelope
    set?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    disconnect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    delete?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    connect?: NicheSolutionBridgeWhereUniqueInput | NicheSolutionBridgeWhereUniqueInput[]
    update?: NicheSolutionBridgeUpdateWithWhereUniqueWithoutIndustryInput | NicheSolutionBridgeUpdateWithWhereUniqueWithoutIndustryInput[]
    updateMany?: NicheSolutionBridgeUpdateManyWithWhereWithoutIndustryInput | NicheSolutionBridgeUpdateManyWithWhereWithoutIndustryInput[]
    deleteMany?: NicheSolutionBridgeScalarWhereInput | NicheSolutionBridgeScalarWhereInput[]
  }

  export type IndustryNodeCreateNestedOneWithoutBridgesInput = {
    create?: XOR<IndustryNodeCreateWithoutBridgesInput, IndustryNodeUncheckedCreateWithoutBridgesInput>
    connectOrCreate?: IndustryNodeCreateOrConnectWithoutBridgesInput
    connect?: IndustryNodeWhereUniqueInput
  }

  export type BundleCreateNestedOneWithoutBridgesInput = {
    create?: XOR<BundleCreateWithoutBridgesInput, BundleUncheckedCreateWithoutBridgesInput>
    connectOrCreate?: BundleCreateOrConnectWithoutBridgesInput
    connect?: BundleWhereUniqueInput
  }

  export type TaxonomyNodeCreateNestedOneWithoutBridgesInput = {
    create?: XOR<TaxonomyNodeCreateWithoutBridgesInput, TaxonomyNodeUncheckedCreateWithoutBridgesInput>
    connectOrCreate?: TaxonomyNodeCreateOrConnectWithoutBridgesInput
    connect?: TaxonomyNodeWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type EnumIndexStatusFieldUpdateOperationsInput = {
    set?: $Enums.IndexStatus
  }

  export type IndustryNodeUpdateOneRequiredWithoutBridgesNestedInput = {
    create?: XOR<IndustryNodeCreateWithoutBridgesInput, IndustryNodeUncheckedCreateWithoutBridgesInput>
    connectOrCreate?: IndustryNodeCreateOrConnectWithoutBridgesInput
    upsert?: IndustryNodeUpsertWithoutBridgesInput
    connect?: IndustryNodeWhereUniqueInput
    update?: XOR<XOR<IndustryNodeUpdateToOneWithWhereWithoutBridgesInput, IndustryNodeUpdateWithoutBridgesInput>, IndustryNodeUncheckedUpdateWithoutBridgesInput>
  }

  export type BundleUpdateOneWithoutBridgesNestedInput = {
    create?: XOR<BundleCreateWithoutBridgesInput, BundleUncheckedCreateWithoutBridgesInput>
    connectOrCreate?: BundleCreateOrConnectWithoutBridgesInput
    upsert?: BundleUpsertWithoutBridgesInput
    disconnect?: BundleWhereInput | boolean
    delete?: BundleWhereInput | boolean
    connect?: BundleWhereUniqueInput
    update?: XOR<XOR<BundleUpdateToOneWithWhereWithoutBridgesInput, BundleUpdateWithoutBridgesInput>, BundleUncheckedUpdateWithoutBridgesInput>
  }

  export type TaxonomyNodeUpdateOneWithoutBridgesNestedInput = {
    create?: XOR<TaxonomyNodeCreateWithoutBridgesInput, TaxonomyNodeUncheckedCreateWithoutBridgesInput>
    connectOrCreate?: TaxonomyNodeCreateOrConnectWithoutBridgesInput
    upsert?: TaxonomyNodeUpsertWithoutBridgesInput
    disconnect?: TaxonomyNodeWhereInput | boolean
    delete?: TaxonomyNodeWhereInput | boolean
    connect?: TaxonomyNodeWhereUniqueInput
    update?: XOR<XOR<TaxonomyNodeUpdateToOneWithWhereWithoutBridgesInput, TaxonomyNodeUpdateWithoutBridgesInput>, TaxonomyNodeUncheckedUpdateWithoutBridgesInput>
  }

  export type UserCreateNestedOneWithoutOrdersInput = {
    create?: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutOrdersInput
    connect?: UserWhereUniqueInput
  }

  export type EnumScaleTierFieldUpdateOperationsInput = {
    set?: $Enums.ScaleTier
  }

  export type EnumInfraStageFieldUpdateOperationsInput = {
    set?: $Enums.InfraStage
  }

  export type UserUpdateOneWithoutOrdersNestedInput = {
    create?: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutOrdersInput
    upsert?: UserUpsertWithoutOrdersInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutOrdersInput, UserUpdateWithoutOrdersInput>, UserUncheckedUpdateWithoutOrdersInput>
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

  export type NestedEnumNodeTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.NodeType | EnumNodeTypeFieldRefInput<$PrismaModel>
    in?: $Enums.NodeType[] | ListEnumNodeTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.NodeType[] | ListEnumNodeTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumNodeTypeFilter<$PrismaModel> | $Enums.NodeType
  }

  export type NestedEnumLifecycleStageFilter<$PrismaModel = never> = {
    equals?: $Enums.LifecycleStage | EnumLifecycleStageFieldRefInput<$PrismaModel>
    in?: $Enums.LifecycleStage[] | ListEnumLifecycleStageFieldRefInput<$PrismaModel>
    notIn?: $Enums.LifecycleStage[] | ListEnumLifecycleStageFieldRefInput<$PrismaModel>
    not?: NestedEnumLifecycleStageFilter<$PrismaModel> | $Enums.LifecycleStage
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

  export type NestedEnumNodeTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NodeType | EnumNodeTypeFieldRefInput<$PrismaModel>
    in?: $Enums.NodeType[] | ListEnumNodeTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.NodeType[] | ListEnumNodeTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumNodeTypeWithAggregatesFilter<$PrismaModel> | $Enums.NodeType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumNodeTypeFilter<$PrismaModel>
    _max?: NestedEnumNodeTypeFilter<$PrismaModel>
  }

  export type NestedEnumLifecycleStageWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LifecycleStage | EnumLifecycleStageFieldRefInput<$PrismaModel>
    in?: $Enums.LifecycleStage[] | ListEnumLifecycleStageFieldRefInput<$PrismaModel>
    notIn?: $Enums.LifecycleStage[] | ListEnumLifecycleStageFieldRefInput<$PrismaModel>
    not?: NestedEnumLifecycleStageWithAggregatesFilter<$PrismaModel> | $Enums.LifecycleStage
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLifecycleStageFilter<$PrismaModel>
    _max?: NestedEnumLifecycleStageFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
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

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedEnumIndexStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.IndexStatus | EnumIndexStatusFieldRefInput<$PrismaModel>
    in?: $Enums.IndexStatus[] | ListEnumIndexStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.IndexStatus[] | ListEnumIndexStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumIndexStatusFilter<$PrismaModel> | $Enums.IndexStatus
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumIndexStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.IndexStatus | EnumIndexStatusFieldRefInput<$PrismaModel>
    in?: $Enums.IndexStatus[] | ListEnumIndexStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.IndexStatus[] | ListEnumIndexStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumIndexStatusWithAggregatesFilter<$PrismaModel> | $Enums.IndexStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumIndexStatusFilter<$PrismaModel>
    _max?: NestedEnumIndexStatusFilter<$PrismaModel>
  }

  export type NestedEnumScaleTierFilter<$PrismaModel = never> = {
    equals?: $Enums.ScaleTier | EnumScaleTierFieldRefInput<$PrismaModel>
    in?: $Enums.ScaleTier[] | ListEnumScaleTierFieldRefInput<$PrismaModel>
    notIn?: $Enums.ScaleTier[] | ListEnumScaleTierFieldRefInput<$PrismaModel>
    not?: NestedEnumScaleTierFilter<$PrismaModel> | $Enums.ScaleTier
  }

  export type NestedEnumInfraStageFilter<$PrismaModel = never> = {
    equals?: $Enums.InfraStage | EnumInfraStageFieldRefInput<$PrismaModel>
    in?: $Enums.InfraStage[] | ListEnumInfraStageFieldRefInput<$PrismaModel>
    notIn?: $Enums.InfraStage[] | ListEnumInfraStageFieldRefInput<$PrismaModel>
    not?: NestedEnumInfraStageFilter<$PrismaModel> | $Enums.InfraStage
  }

  export type NestedEnumScaleTierWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ScaleTier | EnumScaleTierFieldRefInput<$PrismaModel>
    in?: $Enums.ScaleTier[] | ListEnumScaleTierFieldRefInput<$PrismaModel>
    notIn?: $Enums.ScaleTier[] | ListEnumScaleTierFieldRefInput<$PrismaModel>
    not?: NestedEnumScaleTierWithAggregatesFilter<$PrismaModel> | $Enums.ScaleTier
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumScaleTierFilter<$PrismaModel>
    _max?: NestedEnumScaleTierFilter<$PrismaModel>
  }

  export type NestedEnumInfraStageWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InfraStage | EnumInfraStageFieldRefInput<$PrismaModel>
    in?: $Enums.InfraStage[] | ListEnumInfraStageFieldRefInput<$PrismaModel>
    notIn?: $Enums.InfraStage[] | ListEnumInfraStageFieldRefInput<$PrismaModel>
    not?: NestedEnumInfraStageWithAggregatesFilter<$PrismaModel> | $Enums.InfraStage
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInfraStageFilter<$PrismaModel>
    _max?: NestedEnumInfraStageFilter<$PrismaModel>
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

  export type UserCreateWithoutAccountsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    sessions?: SessionCreateNestedManyWithoutUserInput
    orders?: OrderCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutAccountsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    orders?: OrderUncheckedCreateNestedManyWithoutUserInput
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
    orders?: OrderUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    orders?: OrderUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutSessionsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    accounts?: AccountCreateNestedManyWithoutUserInput
    orders?: OrderCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSessionsInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    orders?: OrderUncheckedCreateNestedManyWithoutUserInput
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
    orders?: OrderUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    orders?: OrderUncheckedUpdateManyWithoutUserNestedInput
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

  export type OrderCreateWithoutUserInput = {
    id?: string
    clientName?: string | null
    clientPhone: string
    clientEmail?: string | null
    scaleTier?: $Enums.ScaleTier
    infraStage?: $Enums.InfraStage
    industryUid?: string | null
    itemsJson: JsonNullValueInput | InputJsonValue
    totalAmountRub: number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrderUncheckedCreateWithoutUserInput = {
    id?: string
    clientName?: string | null
    clientPhone: string
    clientEmail?: string | null
    scaleTier?: $Enums.ScaleTier
    infraStage?: $Enums.InfraStage
    industryUid?: string | null
    itemsJson: JsonNullValueInput | InputJsonValue
    totalAmountRub: number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrderCreateOrConnectWithoutUserInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput>
  }

  export type OrderCreateManyUserInputEnvelope = {
    data: OrderCreateManyUserInput | OrderCreateManyUserInput[]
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

  export type OrderUpsertWithWhereUniqueWithoutUserInput = {
    where: OrderWhereUniqueInput
    update: XOR<OrderUpdateWithoutUserInput, OrderUncheckedUpdateWithoutUserInput>
    create: XOR<OrderCreateWithoutUserInput, OrderUncheckedCreateWithoutUserInput>
  }

  export type OrderUpdateWithWhereUniqueWithoutUserInput = {
    where: OrderWhereUniqueInput
    data: XOR<OrderUpdateWithoutUserInput, OrderUncheckedUpdateWithoutUserInput>
  }

  export type OrderUpdateManyWithWhereWithoutUserInput = {
    where: OrderScalarWhereInput
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyWithoutUserInput>
  }

  export type OrderScalarWhereInput = {
    AND?: OrderScalarWhereInput | OrderScalarWhereInput[]
    OR?: OrderScalarWhereInput[]
    NOT?: OrderScalarWhereInput | OrderScalarWhereInput[]
    id?: StringFilter<"Order"> | string
    userId?: StringNullableFilter<"Order"> | string | null
    clientName?: StringNullableFilter<"Order"> | string | null
    clientPhone?: StringFilter<"Order"> | string
    clientEmail?: StringNullableFilter<"Order"> | string | null
    scaleTier?: EnumScaleTierFilter<"Order"> | $Enums.ScaleTier
    infraStage?: EnumInfraStageFilter<"Order"> | $Enums.InfraStage
    industryUid?: StringNullableFilter<"Order"> | string | null
    itemsJson?: JsonFilter<"Order">
    totalAmountRub?: IntFilter<"Order"> | number
    attributionJson?: JsonNullableFilter<"Order">
    status?: StringFilter<"Order"> | string
    createdAt?: DateTimeFilter<"Order"> | Date | string
    updatedAt?: DateTimeFilter<"Order"> | Date | string
  }

  export type NicheSolutionBridgeCreateWithoutServiceInput = {
    id?: string
    staticH1: string
    directAnswerBlock: string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: boolean
    indexStatus?: $Enums.IndexStatus
    rolloutBatch?: number
    publishedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    industry: IndustryNodeCreateNestedOneWithoutBridgesInput
    bundle?: BundleCreateNestedOneWithoutBridgesInput
  }

  export type NicheSolutionBridgeUncheckedCreateWithoutServiceInput = {
    id?: string
    industryUid: string
    bundleUid?: string | null
    staticH1: string
    directAnswerBlock: string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: boolean
    indexStatus?: $Enums.IndexStatus
    rolloutBatch?: number
    publishedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NicheSolutionBridgeCreateOrConnectWithoutServiceInput = {
    where: NicheSolutionBridgeWhereUniqueInput
    create: XOR<NicheSolutionBridgeCreateWithoutServiceInput, NicheSolutionBridgeUncheckedCreateWithoutServiceInput>
  }

  export type NicheSolutionBridgeCreateManyServiceInputEnvelope = {
    data: NicheSolutionBridgeCreateManyServiceInput | NicheSolutionBridgeCreateManyServiceInput[]
    skipDuplicates?: boolean
  }

  export type NicheSolutionBridgeUpsertWithWhereUniqueWithoutServiceInput = {
    where: NicheSolutionBridgeWhereUniqueInput
    update: XOR<NicheSolutionBridgeUpdateWithoutServiceInput, NicheSolutionBridgeUncheckedUpdateWithoutServiceInput>
    create: XOR<NicheSolutionBridgeCreateWithoutServiceInput, NicheSolutionBridgeUncheckedCreateWithoutServiceInput>
  }

  export type NicheSolutionBridgeUpdateWithWhereUniqueWithoutServiceInput = {
    where: NicheSolutionBridgeWhereUniqueInput
    data: XOR<NicheSolutionBridgeUpdateWithoutServiceInput, NicheSolutionBridgeUncheckedUpdateWithoutServiceInput>
  }

  export type NicheSolutionBridgeUpdateManyWithWhereWithoutServiceInput = {
    where: NicheSolutionBridgeScalarWhereInput
    data: XOR<NicheSolutionBridgeUpdateManyMutationInput, NicheSolutionBridgeUncheckedUpdateManyWithoutServiceInput>
  }

  export type NicheSolutionBridgeScalarWhereInput = {
    AND?: NicheSolutionBridgeScalarWhereInput | NicheSolutionBridgeScalarWhereInput[]
    OR?: NicheSolutionBridgeScalarWhereInput[]
    NOT?: NicheSolutionBridgeScalarWhereInput | NicheSolutionBridgeScalarWhereInput[]
    id?: StringFilter<"NicheSolutionBridge"> | string
    industryUid?: StringFilter<"NicheSolutionBridge"> | string
    bundleUid?: StringNullableFilter<"NicheSolutionBridge"> | string | null
    serviceUid?: StringNullableFilter<"NicheSolutionBridge"> | string | null
    staticH1?: StringFilter<"NicheSolutionBridge"> | string
    directAnswerBlock?: StringFilter<"NicheSolutionBridge"> | string
    faqJson?: JsonNullableFilter<"NicheSolutionBridge">
    complianceChecked?: BoolFilter<"NicheSolutionBridge"> | boolean
    indexStatus?: EnumIndexStatusFilter<"NicheSolutionBridge"> | $Enums.IndexStatus
    rolloutBatch?: IntFilter<"NicheSolutionBridge"> | number
    publishedAt?: DateTimeNullableFilter<"NicheSolutionBridge"> | Date | string | null
    createdAt?: DateTimeFilter<"NicheSolutionBridge"> | Date | string
    updatedAt?: DateTimeFilter<"NicheSolutionBridge"> | Date | string
  }

  export type NicheSolutionBridgeCreateWithoutBundleInput = {
    id?: string
    staticH1: string
    directAnswerBlock: string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: boolean
    indexStatus?: $Enums.IndexStatus
    rolloutBatch?: number
    publishedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    industry: IndustryNodeCreateNestedOneWithoutBridgesInput
    service?: TaxonomyNodeCreateNestedOneWithoutBridgesInput
  }

  export type NicheSolutionBridgeUncheckedCreateWithoutBundleInput = {
    id?: string
    industryUid: string
    serviceUid?: string | null
    staticH1: string
    directAnswerBlock: string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: boolean
    indexStatus?: $Enums.IndexStatus
    rolloutBatch?: number
    publishedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NicheSolutionBridgeCreateOrConnectWithoutBundleInput = {
    where: NicheSolutionBridgeWhereUniqueInput
    create: XOR<NicheSolutionBridgeCreateWithoutBundleInput, NicheSolutionBridgeUncheckedCreateWithoutBundleInput>
  }

  export type NicheSolutionBridgeCreateManyBundleInputEnvelope = {
    data: NicheSolutionBridgeCreateManyBundleInput | NicheSolutionBridgeCreateManyBundleInput[]
    skipDuplicates?: boolean
  }

  export type NicheSolutionBridgeUpsertWithWhereUniqueWithoutBundleInput = {
    where: NicheSolutionBridgeWhereUniqueInput
    update: XOR<NicheSolutionBridgeUpdateWithoutBundleInput, NicheSolutionBridgeUncheckedUpdateWithoutBundleInput>
    create: XOR<NicheSolutionBridgeCreateWithoutBundleInput, NicheSolutionBridgeUncheckedCreateWithoutBundleInput>
  }

  export type NicheSolutionBridgeUpdateWithWhereUniqueWithoutBundleInput = {
    where: NicheSolutionBridgeWhereUniqueInput
    data: XOR<NicheSolutionBridgeUpdateWithoutBundleInput, NicheSolutionBridgeUncheckedUpdateWithoutBundleInput>
  }

  export type NicheSolutionBridgeUpdateManyWithWhereWithoutBundleInput = {
    where: NicheSolutionBridgeScalarWhereInput
    data: XOR<NicheSolutionBridgeUpdateManyMutationInput, NicheSolutionBridgeUncheckedUpdateManyWithoutBundleInput>
  }

  export type NicheSolutionBridgeCreateWithoutIndustryInput = {
    id?: string
    staticH1: string
    directAnswerBlock: string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: boolean
    indexStatus?: $Enums.IndexStatus
    rolloutBatch?: number
    publishedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    bundle?: BundleCreateNestedOneWithoutBridgesInput
    service?: TaxonomyNodeCreateNestedOneWithoutBridgesInput
  }

  export type NicheSolutionBridgeUncheckedCreateWithoutIndustryInput = {
    id?: string
    bundleUid?: string | null
    serviceUid?: string | null
    staticH1: string
    directAnswerBlock: string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: boolean
    indexStatus?: $Enums.IndexStatus
    rolloutBatch?: number
    publishedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NicheSolutionBridgeCreateOrConnectWithoutIndustryInput = {
    where: NicheSolutionBridgeWhereUniqueInput
    create: XOR<NicheSolutionBridgeCreateWithoutIndustryInput, NicheSolutionBridgeUncheckedCreateWithoutIndustryInput>
  }

  export type NicheSolutionBridgeCreateManyIndustryInputEnvelope = {
    data: NicheSolutionBridgeCreateManyIndustryInput | NicheSolutionBridgeCreateManyIndustryInput[]
    skipDuplicates?: boolean
  }

  export type NicheSolutionBridgeUpsertWithWhereUniqueWithoutIndustryInput = {
    where: NicheSolutionBridgeWhereUniqueInput
    update: XOR<NicheSolutionBridgeUpdateWithoutIndustryInput, NicheSolutionBridgeUncheckedUpdateWithoutIndustryInput>
    create: XOR<NicheSolutionBridgeCreateWithoutIndustryInput, NicheSolutionBridgeUncheckedCreateWithoutIndustryInput>
  }

  export type NicheSolutionBridgeUpdateWithWhereUniqueWithoutIndustryInput = {
    where: NicheSolutionBridgeWhereUniqueInput
    data: XOR<NicheSolutionBridgeUpdateWithoutIndustryInput, NicheSolutionBridgeUncheckedUpdateWithoutIndustryInput>
  }

  export type NicheSolutionBridgeUpdateManyWithWhereWithoutIndustryInput = {
    where: NicheSolutionBridgeScalarWhereInput
    data: XOR<NicheSolutionBridgeUpdateManyMutationInput, NicheSolutionBridgeUncheckedUpdateManyWithoutIndustryInput>
  }

  export type IndustryNodeCreateWithoutBridgesInput = {
    uid: string
    parentUid?: string | null
    level?: number
    slug: string
    title: string
    facetCode: string
    complexityMultiplier?: number
    checkRange?: string | null
    marginRange?: string | null
    peakSeason?: string | null
    complianceRules: string
    mainPain: string
    scopeOut?: string | null
    routingRule?: string | null
    entryBundles?: IndustryNodeCreateentryBundlesInput | string[]
    aiHookTitle?: string | null
    qualifierQuestions?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type IndustryNodeUncheckedCreateWithoutBridgesInput = {
    uid: string
    parentUid?: string | null
    level?: number
    slug: string
    title: string
    facetCode: string
    complexityMultiplier?: number
    checkRange?: string | null
    marginRange?: string | null
    peakSeason?: string | null
    complianceRules: string
    mainPain: string
    scopeOut?: string | null
    routingRule?: string | null
    entryBundles?: IndustryNodeCreateentryBundlesInput | string[]
    aiHookTitle?: string | null
    qualifierQuestions?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type IndustryNodeCreateOrConnectWithoutBridgesInput = {
    where: IndustryNodeWhereUniqueInput
    create: XOR<IndustryNodeCreateWithoutBridgesInput, IndustryNodeUncheckedCreateWithoutBridgesInput>
  }

  export type BundleCreateWithoutBridgesInput = {
    uid: string
    primaryParentUid: string
    secondaryParentUids?: BundleCreatesecondaryParentUidsInput | string[]
    treePath: string
    slug: string
    title: string
    semanticSummary: string
    synonyms?: BundleCreatesynonymsInput | string[]
    negativeKeywords?: BundleCreatenegativeKeywordsInput | string[]
    artifact: string
    kpi: string
    pricingModel?: string
    tier?: string
    passThroughCost?: number
    aiValueBase?: number
    requiredPrerequisiteUid?: string | null
    includesUids?: BundleCreateincludesUidsInput | string[]
    prerequisiteUids?: BundleCreateprerequisiteUidsInput | string[]
    upsellUids?: BundleCreateupsellUidsInput | string[]
    allowedFacets?: BundleCreateallowedFacetsInput | string[]
    clientPrecondition: string
    externalCosts: string
    retainerUpsellUid?: string | null
    pwaRetentionHook: string
    lifecycleStage?: $Enums.LifecycleStage
    replacedByUid?: string | null
    versionAdded?: string
    reviewDate?: string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BundleUncheckedCreateWithoutBridgesInput = {
    uid: string
    primaryParentUid: string
    secondaryParentUids?: BundleCreatesecondaryParentUidsInput | string[]
    treePath: string
    slug: string
    title: string
    semanticSummary: string
    synonyms?: BundleCreatesynonymsInput | string[]
    negativeKeywords?: BundleCreatenegativeKeywordsInput | string[]
    artifact: string
    kpi: string
    pricingModel?: string
    tier?: string
    passThroughCost?: number
    aiValueBase?: number
    requiredPrerequisiteUid?: string | null
    includesUids?: BundleCreateincludesUidsInput | string[]
    prerequisiteUids?: BundleCreateprerequisiteUidsInput | string[]
    upsellUids?: BundleCreateupsellUidsInput | string[]
    allowedFacets?: BundleCreateallowedFacetsInput | string[]
    clientPrecondition: string
    externalCosts: string
    retainerUpsellUid?: string | null
    pwaRetentionHook: string
    lifecycleStage?: $Enums.LifecycleStage
    replacedByUid?: string | null
    versionAdded?: string
    reviewDate?: string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BundleCreateOrConnectWithoutBridgesInput = {
    where: BundleWhereUniqueInput
    create: XOR<BundleCreateWithoutBridgesInput, BundleUncheckedCreateWithoutBridgesInput>
  }

  export type TaxonomyNodeCreateWithoutBridgesInput = {
    uid: string
    primaryParentUid?: string | null
    secondaryParentUids?: TaxonomyNodeCreatesecondaryParentUidsInput | string[]
    treePath: string
    level: number
    nodeType: $Enums.NodeType
    slug: string
    title: string
    semanticSummary: string
    synonyms?: TaxonomyNodeCreatesynonymsInput | string[]
    negativeKeywords?: TaxonomyNodeCreatenegativeKeywordsInput | string[]
    artifact?: string | null
    kpi?: string | null
    pricingModel?: string
    tier?: string
    startPriceRub?: number
    allowedFacets?: TaxonomyNodeCreateallowedFacetsInput | string[]
    prerequisiteUids?: TaxonomyNodeCreateprerequisiteUidsInput | string[]
    upsellUids?: TaxonomyNodeCreateupsellUidsInput | string[]
    versionAdded?: string
    lifecycleStage?: $Enums.LifecycleStage
    replacedByUid?: string | null
    reviewDate?: string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaxonomyNodeUncheckedCreateWithoutBridgesInput = {
    uid: string
    primaryParentUid?: string | null
    secondaryParentUids?: TaxonomyNodeCreatesecondaryParentUidsInput | string[]
    treePath: string
    level: number
    nodeType: $Enums.NodeType
    slug: string
    title: string
    semanticSummary: string
    synonyms?: TaxonomyNodeCreatesynonymsInput | string[]
    negativeKeywords?: TaxonomyNodeCreatenegativeKeywordsInput | string[]
    artifact?: string | null
    kpi?: string | null
    pricingModel?: string
    tier?: string
    startPriceRub?: number
    allowedFacets?: TaxonomyNodeCreateallowedFacetsInput | string[]
    prerequisiteUids?: TaxonomyNodeCreateprerequisiteUidsInput | string[]
    upsellUids?: TaxonomyNodeCreateupsellUidsInput | string[]
    versionAdded?: string
    lifecycleStage?: $Enums.LifecycleStage
    replacedByUid?: string | null
    reviewDate?: string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaxonomyNodeCreateOrConnectWithoutBridgesInput = {
    where: TaxonomyNodeWhereUniqueInput
    create: XOR<TaxonomyNodeCreateWithoutBridgesInput, TaxonomyNodeUncheckedCreateWithoutBridgesInput>
  }

  export type IndustryNodeUpsertWithoutBridgesInput = {
    update: XOR<IndustryNodeUpdateWithoutBridgesInput, IndustryNodeUncheckedUpdateWithoutBridgesInput>
    create: XOR<IndustryNodeCreateWithoutBridgesInput, IndustryNodeUncheckedCreateWithoutBridgesInput>
    where?: IndustryNodeWhereInput
  }

  export type IndustryNodeUpdateToOneWithWhereWithoutBridgesInput = {
    where?: IndustryNodeWhereInput
    data: XOR<IndustryNodeUpdateWithoutBridgesInput, IndustryNodeUncheckedUpdateWithoutBridgesInput>
  }

  export type IndustryNodeUpdateWithoutBridgesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    parentUid?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    facetCode?: StringFieldUpdateOperationsInput | string
    complexityMultiplier?: FloatFieldUpdateOperationsInput | number
    checkRange?: NullableStringFieldUpdateOperationsInput | string | null
    marginRange?: NullableStringFieldUpdateOperationsInput | string | null
    peakSeason?: NullableStringFieldUpdateOperationsInput | string | null
    complianceRules?: StringFieldUpdateOperationsInput | string
    mainPain?: StringFieldUpdateOperationsInput | string
    scopeOut?: NullableStringFieldUpdateOperationsInput | string | null
    routingRule?: NullableStringFieldUpdateOperationsInput | string | null
    entryBundles?: IndustryNodeUpdateentryBundlesInput | string[]
    aiHookTitle?: NullableStringFieldUpdateOperationsInput | string | null
    qualifierQuestions?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IndustryNodeUncheckedUpdateWithoutBridgesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    parentUid?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    facetCode?: StringFieldUpdateOperationsInput | string
    complexityMultiplier?: FloatFieldUpdateOperationsInput | number
    checkRange?: NullableStringFieldUpdateOperationsInput | string | null
    marginRange?: NullableStringFieldUpdateOperationsInput | string | null
    peakSeason?: NullableStringFieldUpdateOperationsInput | string | null
    complianceRules?: StringFieldUpdateOperationsInput | string
    mainPain?: StringFieldUpdateOperationsInput | string
    scopeOut?: NullableStringFieldUpdateOperationsInput | string | null
    routingRule?: NullableStringFieldUpdateOperationsInput | string | null
    entryBundles?: IndustryNodeUpdateentryBundlesInput | string[]
    aiHookTitle?: NullableStringFieldUpdateOperationsInput | string | null
    qualifierQuestions?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BundleUpsertWithoutBridgesInput = {
    update: XOR<BundleUpdateWithoutBridgesInput, BundleUncheckedUpdateWithoutBridgesInput>
    create: XOR<BundleCreateWithoutBridgesInput, BundleUncheckedCreateWithoutBridgesInput>
    where?: BundleWhereInput
  }

  export type BundleUpdateToOneWithWhereWithoutBridgesInput = {
    where?: BundleWhereInput
    data: XOR<BundleUpdateWithoutBridgesInput, BundleUncheckedUpdateWithoutBridgesInput>
  }

  export type BundleUpdateWithoutBridgesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primaryParentUid?: StringFieldUpdateOperationsInput | string
    secondaryParentUids?: BundleUpdatesecondaryParentUidsInput | string[]
    treePath?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semanticSummary?: StringFieldUpdateOperationsInput | string
    synonyms?: BundleUpdatesynonymsInput | string[]
    negativeKeywords?: BundleUpdatenegativeKeywordsInput | string[]
    artifact?: StringFieldUpdateOperationsInput | string
    kpi?: StringFieldUpdateOperationsInput | string
    pricingModel?: StringFieldUpdateOperationsInput | string
    tier?: StringFieldUpdateOperationsInput | string
    passThroughCost?: IntFieldUpdateOperationsInput | number
    aiValueBase?: IntFieldUpdateOperationsInput | number
    requiredPrerequisiteUid?: NullableStringFieldUpdateOperationsInput | string | null
    includesUids?: BundleUpdateincludesUidsInput | string[]
    prerequisiteUids?: BundleUpdateprerequisiteUidsInput | string[]
    upsellUids?: BundleUpdateupsellUidsInput | string[]
    allowedFacets?: BundleUpdateallowedFacetsInput | string[]
    clientPrecondition?: StringFieldUpdateOperationsInput | string
    externalCosts?: StringFieldUpdateOperationsInput | string
    retainerUpsellUid?: NullableStringFieldUpdateOperationsInput | string | null
    pwaRetentionHook?: StringFieldUpdateOperationsInput | string
    lifecycleStage?: EnumLifecycleStageFieldUpdateOperationsInput | $Enums.LifecycleStage
    replacedByUid?: NullableStringFieldUpdateOperationsInput | string | null
    versionAdded?: StringFieldUpdateOperationsInput | string
    reviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BundleUncheckedUpdateWithoutBridgesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primaryParentUid?: StringFieldUpdateOperationsInput | string
    secondaryParentUids?: BundleUpdatesecondaryParentUidsInput | string[]
    treePath?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semanticSummary?: StringFieldUpdateOperationsInput | string
    synonyms?: BundleUpdatesynonymsInput | string[]
    negativeKeywords?: BundleUpdatenegativeKeywordsInput | string[]
    artifact?: StringFieldUpdateOperationsInput | string
    kpi?: StringFieldUpdateOperationsInput | string
    pricingModel?: StringFieldUpdateOperationsInput | string
    tier?: StringFieldUpdateOperationsInput | string
    passThroughCost?: IntFieldUpdateOperationsInput | number
    aiValueBase?: IntFieldUpdateOperationsInput | number
    requiredPrerequisiteUid?: NullableStringFieldUpdateOperationsInput | string | null
    includesUids?: BundleUpdateincludesUidsInput | string[]
    prerequisiteUids?: BundleUpdateprerequisiteUidsInput | string[]
    upsellUids?: BundleUpdateupsellUidsInput | string[]
    allowedFacets?: BundleUpdateallowedFacetsInput | string[]
    clientPrecondition?: StringFieldUpdateOperationsInput | string
    externalCosts?: StringFieldUpdateOperationsInput | string
    retainerUpsellUid?: NullableStringFieldUpdateOperationsInput | string | null
    pwaRetentionHook?: StringFieldUpdateOperationsInput | string
    lifecycleStage?: EnumLifecycleStageFieldUpdateOperationsInput | $Enums.LifecycleStage
    replacedByUid?: NullableStringFieldUpdateOperationsInput | string | null
    versionAdded?: StringFieldUpdateOperationsInput | string
    reviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaxonomyNodeUpsertWithoutBridgesInput = {
    update: XOR<TaxonomyNodeUpdateWithoutBridgesInput, TaxonomyNodeUncheckedUpdateWithoutBridgesInput>
    create: XOR<TaxonomyNodeCreateWithoutBridgesInput, TaxonomyNodeUncheckedCreateWithoutBridgesInput>
    where?: TaxonomyNodeWhereInput
  }

  export type TaxonomyNodeUpdateToOneWithWhereWithoutBridgesInput = {
    where?: TaxonomyNodeWhereInput
    data: XOR<TaxonomyNodeUpdateWithoutBridgesInput, TaxonomyNodeUncheckedUpdateWithoutBridgesInput>
  }

  export type TaxonomyNodeUpdateWithoutBridgesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primaryParentUid?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryParentUids?: TaxonomyNodeUpdatesecondaryParentUidsInput | string[]
    treePath?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    nodeType?: EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semanticSummary?: StringFieldUpdateOperationsInput | string
    synonyms?: TaxonomyNodeUpdatesynonymsInput | string[]
    negativeKeywords?: TaxonomyNodeUpdatenegativeKeywordsInput | string[]
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricingModel?: StringFieldUpdateOperationsInput | string
    tier?: StringFieldUpdateOperationsInput | string
    startPriceRub?: IntFieldUpdateOperationsInput | number
    allowedFacets?: TaxonomyNodeUpdateallowedFacetsInput | string[]
    prerequisiteUids?: TaxonomyNodeUpdateprerequisiteUidsInput | string[]
    upsellUids?: TaxonomyNodeUpdateupsellUidsInput | string[]
    versionAdded?: StringFieldUpdateOperationsInput | string
    lifecycleStage?: EnumLifecycleStageFieldUpdateOperationsInput | $Enums.LifecycleStage
    replacedByUid?: NullableStringFieldUpdateOperationsInput | string | null
    reviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaxonomyNodeUncheckedUpdateWithoutBridgesInput = {
    uid?: StringFieldUpdateOperationsInput | string
    primaryParentUid?: NullableStringFieldUpdateOperationsInput | string | null
    secondaryParentUids?: TaxonomyNodeUpdatesecondaryParentUidsInput | string[]
    treePath?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    nodeType?: EnumNodeTypeFieldUpdateOperationsInput | $Enums.NodeType
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    semanticSummary?: StringFieldUpdateOperationsInput | string
    synonyms?: TaxonomyNodeUpdatesynonymsInput | string[]
    negativeKeywords?: TaxonomyNodeUpdatenegativeKeywordsInput | string[]
    artifact?: NullableStringFieldUpdateOperationsInput | string | null
    kpi?: NullableStringFieldUpdateOperationsInput | string | null
    pricingModel?: StringFieldUpdateOperationsInput | string
    tier?: StringFieldUpdateOperationsInput | string
    startPriceRub?: IntFieldUpdateOperationsInput | number
    allowedFacets?: TaxonomyNodeUpdateallowedFacetsInput | string[]
    prerequisiteUids?: TaxonomyNodeUpdateprerequisiteUidsInput | string[]
    upsellUids?: TaxonomyNodeUpdateupsellUidsInput | string[]
    versionAdded?: StringFieldUpdateOperationsInput | string
    lifecycleStage?: EnumLifecycleStageFieldUpdateOperationsInput | $Enums.LifecycleStage
    replacedByUid?: NullableStringFieldUpdateOperationsInput | string | null
    reviewDate?: NullableStringFieldUpdateOperationsInput | string | null
    seoContentJson?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateWithoutOrdersInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    accounts?: AccountCreateNestedManyWithoutUserInput
    sessions?: SessionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutOrdersInput = {
    id?: string
    name?: string | null
    email?: string | null
    emailVerified?: Date | string | null
    image?: string | null
    accounts?: AccountUncheckedCreateNestedManyWithoutUserInput
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutOrdersInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
  }

  export type UserUpsertWithoutOrdersInput = {
    update: XOR<UserUpdateWithoutOrdersInput, UserUncheckedUpdateWithoutOrdersInput>
    create: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutOrdersInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutOrdersInput, UserUncheckedUpdateWithoutOrdersInput>
  }

  export type UserUpdateWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUpdateManyWithoutUserNestedInput
    sessions?: SessionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    emailVerified?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    accounts?: AccountUncheckedUpdateManyWithoutUserNestedInput
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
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

  export type OrderCreateManyUserInput = {
    id?: string
    clientName?: string | null
    clientPhone: string
    clientEmail?: string | null
    scaleTier?: $Enums.ScaleTier
    infraStage?: $Enums.InfraStage
    industryUid?: string | null
    itemsJson: JsonNullValueInput | InputJsonValue
    totalAmountRub: number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: string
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

  export type OrderUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    clientPhone?: StringFieldUpdateOperationsInput | string
    clientEmail?: NullableStringFieldUpdateOperationsInput | string | null
    scaleTier?: EnumScaleTierFieldUpdateOperationsInput | $Enums.ScaleTier
    infraStage?: EnumInfraStageFieldUpdateOperationsInput | $Enums.InfraStage
    industryUid?: NullableStringFieldUpdateOperationsInput | string | null
    itemsJson?: JsonNullValueInput | InputJsonValue
    totalAmountRub?: IntFieldUpdateOperationsInput | number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    clientPhone?: StringFieldUpdateOperationsInput | string
    clientEmail?: NullableStringFieldUpdateOperationsInput | string | null
    scaleTier?: EnumScaleTierFieldUpdateOperationsInput | $Enums.ScaleTier
    infraStage?: EnumInfraStageFieldUpdateOperationsInput | $Enums.InfraStage
    industryUid?: NullableStringFieldUpdateOperationsInput | string | null
    itemsJson?: JsonNullValueInput | InputJsonValue
    totalAmountRub?: IntFieldUpdateOperationsInput | number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    clientPhone?: StringFieldUpdateOperationsInput | string
    clientEmail?: NullableStringFieldUpdateOperationsInput | string | null
    scaleTier?: EnumScaleTierFieldUpdateOperationsInput | $Enums.ScaleTier
    infraStage?: EnumInfraStageFieldUpdateOperationsInput | $Enums.InfraStage
    industryUid?: NullableStringFieldUpdateOperationsInput | string | null
    itemsJson?: JsonNullValueInput | InputJsonValue
    totalAmountRub?: IntFieldUpdateOperationsInput | number
    attributionJson?: NullableJsonNullValueInput | InputJsonValue
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NicheSolutionBridgeCreateManyServiceInput = {
    id?: string
    industryUid: string
    bundleUid?: string | null
    staticH1: string
    directAnswerBlock: string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: boolean
    indexStatus?: $Enums.IndexStatus
    rolloutBatch?: number
    publishedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NicheSolutionBridgeUpdateWithoutServiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    industry?: IndustryNodeUpdateOneRequiredWithoutBridgesNestedInput
    bundle?: BundleUpdateOneWithoutBridgesNestedInput
  }

  export type NicheSolutionBridgeUncheckedUpdateWithoutServiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    industryUid?: StringFieldUpdateOperationsInput | string
    bundleUid?: NullableStringFieldUpdateOperationsInput | string | null
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NicheSolutionBridgeUncheckedUpdateManyWithoutServiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    industryUid?: StringFieldUpdateOperationsInput | string
    bundleUid?: NullableStringFieldUpdateOperationsInput | string | null
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NicheSolutionBridgeCreateManyBundleInput = {
    id?: string
    industryUid: string
    serviceUid?: string | null
    staticH1: string
    directAnswerBlock: string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: boolean
    indexStatus?: $Enums.IndexStatus
    rolloutBatch?: number
    publishedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NicheSolutionBridgeUpdateWithoutBundleInput = {
    id?: StringFieldUpdateOperationsInput | string
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    industry?: IndustryNodeUpdateOneRequiredWithoutBridgesNestedInput
    service?: TaxonomyNodeUpdateOneWithoutBridgesNestedInput
  }

  export type NicheSolutionBridgeUncheckedUpdateWithoutBundleInput = {
    id?: StringFieldUpdateOperationsInput | string
    industryUid?: StringFieldUpdateOperationsInput | string
    serviceUid?: NullableStringFieldUpdateOperationsInput | string | null
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NicheSolutionBridgeUncheckedUpdateManyWithoutBundleInput = {
    id?: StringFieldUpdateOperationsInput | string
    industryUid?: StringFieldUpdateOperationsInput | string
    serviceUid?: NullableStringFieldUpdateOperationsInput | string | null
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NicheSolutionBridgeCreateManyIndustryInput = {
    id?: string
    bundleUid?: string | null
    serviceUid?: string | null
    staticH1: string
    directAnswerBlock: string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: boolean
    indexStatus?: $Enums.IndexStatus
    rolloutBatch?: number
    publishedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NicheSolutionBridgeUpdateWithoutIndustryInput = {
    id?: StringFieldUpdateOperationsInput | string
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bundle?: BundleUpdateOneWithoutBridgesNestedInput
    service?: TaxonomyNodeUpdateOneWithoutBridgesNestedInput
  }

  export type NicheSolutionBridgeUncheckedUpdateWithoutIndustryInput = {
    id?: StringFieldUpdateOperationsInput | string
    bundleUid?: NullableStringFieldUpdateOperationsInput | string | null
    serviceUid?: NullableStringFieldUpdateOperationsInput | string | null
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NicheSolutionBridgeUncheckedUpdateManyWithoutIndustryInput = {
    id?: StringFieldUpdateOperationsInput | string
    bundleUid?: NullableStringFieldUpdateOperationsInput | string | null
    serviceUid?: NullableStringFieldUpdateOperationsInput | string | null
    staticH1?: StringFieldUpdateOperationsInput | string
    directAnswerBlock?: StringFieldUpdateOperationsInput | string
    faqJson?: NullableJsonNullValueInput | InputJsonValue
    complianceChecked?: BoolFieldUpdateOperationsInput | boolean
    indexStatus?: EnumIndexStatusFieldUpdateOperationsInput | $Enums.IndexStatus
    rolloutBatch?: IntFieldUpdateOperationsInput | number
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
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