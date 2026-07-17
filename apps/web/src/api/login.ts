import { http } from './http'

/** 占位：联调真实登录接口时替换为 POST /auth/login 等。 */
export async function fetchHello() {
  const { data } = await http.get<{ ok: boolean; message: string }>(
    '/v1/hello'
  )
  return data
}


export async function fetchRequest(id: string) {
  const { data } = await http.get<{ ok: boolean; message: string }>(
    `/v1/request?id=${id}`
  )
  return data
}

export async function fetchRequestById(id: string) {
  const { data } = await http.get<{ ok: boolean; message: string }>(
    `/v1/requests/${id}`
  )
  return data
}

export const fetchEntryComment = async (id: string, commentId: string) => {
  const { data } = await http.get<{ ok: boolean; message: string }>(
    `/entry/${id}/comment/${commentId}`
  )
  return data
}

export const fetchSearch = async () => {
  const { data } = await http.get<{ ok: boolean; message: string }>(
    `/search?tags=aaa&tags=bbb`,
  )
  return data
}