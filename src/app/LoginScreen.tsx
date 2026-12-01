import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { styles } from '../styles/LoginScreen.styles';
import { autenticar } from '../utils/usuarios';
import { emailValido } from '../utils/validadores';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  async function aoEntrar() {
    if (!email.trim() || !senha.trim()) {
      Alert.alert('Atenção', 'Preencha o e-mail e a senha para entrar.');
      return;
    }
    if (!emailValido(email)) {
      Alert.alert(
        'E-mail inválido',
        'Digite um e-mail válido, por exemplo: nome@email.com'
      );
      return;
    }

    // acessos reservados (qualquer e-mail)
    if (senha === '123456') {
      router.replace('/cadastro-instrutor');
      return;
    }
    if (senha === '1234567') {
      router.replace('/controle-matriculas');
      return;
    }

    // aluno: precisa bater com o cadastro
    const resultado = await autenticar(email, senha);

    if (resultado === 'nao-cadastrado') {
      Alert.alert(
        'Sem cadastro',
        'Não existe nenhuma conta cadastrada com esse e-mail.',
        [
          { text: 'OK', style: 'cancel' },
          { text: 'Cadastrar agora', onPress: () => router.push('/cadastro') },
        ]
      );
      return;
    }

    if (resultado === 'senha-incorreta') {
      Alert.alert('Senha incorreta', 'A senha digitada está errada.');
      return;
    }

    // todo login de aluno vai para o plano black
    router.replace({
      pathname: '/dashboard',
      params: { plano: 'black' },
    });
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          onPress={() => router.replace('/')}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </Pressable>

        <View style={styles.card}>
          <View style={styles.headerSpacing}>
            <Text style={styles.title}>Bem-vindo de volta</Text>
            <Text style={styles.subtitle}>Acesse sua conta para continuar</Text>
          </View>

          <Text importantForAccessibility="no" style={styles.label}>
            E-mail
          </Text>
          <View style={styles.inputWrapper}>
            <Ionicons
              name="mail-outline"
              size={20}
              color="#94A3B8"
              style={styles.inputIcon}
              importantForAccessibility="no"
              accessibilityElementsHidden
            />
            <TextInput
              style={styles.input}
              placeholder="Digite seu e-mail"
              placeholderTextColor="#94A3B8"
              accessibilityLabel="E-mail"
              autoComplete="email"
              textContentType="emailAddress"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <Text importantForAccessibility="no" style={styles.label}>
            Senha
          </Text>
          <View style={styles.passwordWrapper}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#94A3B8"
              style={styles.inputIcon}
              importantForAccessibility="no"
              accessibilityElementsHidden
            />
            <TextInput
              style={styles.input}
              placeholder="Digite sua senha"
              placeholderTextColor="#94A3B8"
              accessibilityLabel="Senha"
              autoComplete="password"
              textContentType="password"
              secureTextEntry={!mostrarSenha}
              value={senha}
              onChangeText={setSenha}
            />
            <Pressable
              onPress={() => setMostrarSenha(!mostrarSenha)}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel={
                mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'
              }
            >
              <Ionicons
                name={mostrarSenha ? 'eye-outline' : 'eye-off-outline'}
                size={20}
                color="#94A3B8"
              />
            </Pressable>
          </View>

          <Pressable
            onPress={aoEntrar}
            accessibilityRole="button"
            accessibilityLabel="Entrar"
            style={styles.button}
          >
            <Text style={styles.buttonText}>Entrar</Text>
          </Pressable>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Ainda não tem conta?</Text>
            <Pressable
              onPress={() => router.push('/cadastro')}
              accessibilityRole="link"
              accessibilityLabel="Cadastre-se"
            >
              <Text style={styles.registerLink}>Cadastre-se</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.footerText}>HeliosFit • Treino & Performance</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
