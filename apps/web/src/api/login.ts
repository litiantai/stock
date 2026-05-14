import { http } from './http'

/** 占位：联调真实登录接口时替换为 POST /auth/login 等。 */
export async function fetchHello() {
  const { data } = await http.get<{ ok: boolean; message: string }>(
    '/v1/hello'
  )
  return data
}
