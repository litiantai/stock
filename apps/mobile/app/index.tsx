import { useCallback, useState } from 'react'
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { fetchHello } from '../lib/api/hello'
import { formatAxiosRequestError } from '../lib/api/formatAxiosRequestError'

export default function HomeScreen() {
  const [result, setResult] = useState<string | null>(null)
  const [errorText, setErrorText] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  const handleHello = useCallback(async () => {
    setPending(true)
    setErrorText(null)
    setResult(null)
    try {
      const data = await fetchHello()
      setResult(data.message ?? JSON.stringify(data))
    } catch (error) {
      console.warn('[fetchHello]', error)
      setErrorText(
        `${formatAxiosRequestError(error)}\n请检查后端是否启动、端口是否与 EXPO_PUBLIC_API_BASE_URL 一致；Android 模拟器可用 10.0.2.2 替换 localhost。`
      )
    } finally {
      setPending(false)
    }
  }, [])

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.center}>
        <Pressable
          onPress={handleHello}
          disabled={pending}
          style={({ pressed }) => [
            styles.btn,
            pending && styles.btnDisabled,
            pressed && !pending && styles.btnPressed,
          ]}
        >
          <Text style={styles.btnLabel}>
            {pending ? '请求中…' : '请求 /v1/hello'}
          </Text>
        </Pressable>

        {result ? (
          <Text selectable style={styles.ok}>
            {result}
          </Text>
        ) : null}
        {errorText ? (
          <Text selectable style={styles.err}>
            {errorText}
          </Text>
        ) : null}
        <Text style={styles.tagline}>宝贝，晚上好，我是第一个应用</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, padding: 16 },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#6366f1',
  },
  btnPressed: {
    opacity: 0.88,
  },
  btnDisabled: {
    opacity: 0.55,
  },
  btnLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  ok: {
    marginTop: 16,
    color: '#15803d',
    fontSize: 16,
    textAlign: 'center',
    maxWidth: '100%',
  },
  err: {
    marginTop: 16,
    color: '#c62828',
    fontSize: 13,
    textAlign: 'left',
    maxWidth: '100%',
  },
  tagline: {
    color: 'blue',
    fontSize: 20,
    marginTop: 24,
  },
})
