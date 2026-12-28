import "server-only";
import { MongoClient, type Db } from "mongodb";

// 개발 중 HMR로 모듈이 다시 로드되어도 연결을 재사용하도록 전역에 보관합니다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClient?: MongoClient;
};

function getClient(): MongoClient {
  if (!globalForMongo._mongoClient) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("환경 변수 MONGODB_URI가 설정되지 않았습니다.");
    }
    globalForMongo._mongoClient = new MongoClient(uri);
  }
  return globalForMongo._mongoClient;
}

/** MONGODB_URI에 적힌 데이터베이스를 반환합니다. 첫 쿼리 때 자동으로 연결됩니다. */
export function getDb(): Db {
  return getClient().db();
}
