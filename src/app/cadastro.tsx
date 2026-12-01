import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  KeyboardTypeOptions,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import CampoTelefone from '../components/CampoTelefone';
import { styles } from '../styles/Cadastro.styles';
import {
  apenasNumeros,
  formatarCPF,
  formatarData,
} from '../utils/formatadores';
import { PAISES, Pais } from '../utils/paises';
import { cadastrarUsuario } from '../utils/usuarios';

type CampoProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (texto: string) => void;
  icone: keyof typeof Ionicons.glyphMap;
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  maxLength?: number;
  accessibilityHint?: string;
  direita?: React.ReactNode;
};

function Campo({
  label,
  placeholder,
  value,
  onChangeText,
  icone,
  keyboardType,
  secureTextEntry,
  autoCapitalize = 'none',
  maxLength,
  accessibilityHint,
  direita,
}: CampoProps) {
  return (
    <View style={styles.campo}>
      <Text
        style={styles.label}
        importantForAccessibility="no"
        accessibilityElementsHidden
      >
        {label}
      </Text>
      <View style={styles.inputBox}>
        <Ionicons
          name={icone}
          size={20}
          color="#94A3B8"
          style={styles.inputIcon}
          importantForAccessibility="no"
          accessibilityElementsHidden
        />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
          accessibilityLabel={label}
          accessibilityHint={accessibilityHint}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          autoCapitalize={autoCapitalize}
          maxLength={maxLength}
        />
        {direita}
      </View>
    </View>
  );
}

export default function Cadastro() {
  const router = useRouter();

  const [nome, setNome] = useState('');
  const [nascimento, setNascimento] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [verSenha, setVerSenha] = useState(false);
  const [verConfirmar, setVerConfirmar] = useState(false);
  const [pais, setPais] = useState<Pais>(PAISES[0]);

  function validar(): string | null {
    if (!nome.trim()) return 'Digite seu nome completo.';
    if (nascimento.length < 10)
      return 'Digite a data de nascimento completa (DD/MM/AAAA).';
    if (apenasNumeros(cpf).length !== 11)
      return 'O CPF precisa ter 11 dígitos.';
    if (apenasNumeros(telefone).length < 8) return 'Digite um telefone válido.';
    if (!/^\S+@\S+\.\S+$/.test(email)) return 'Digite um e-mail válido.';
    if (senha.length < 6) return 'A senha precisa ter pelo menos 6 caracteres.';
    if (senha !== confirmar) return 'As senhas não são iguais.';
    if (senha === '123456' || senha === '1234567')
      return 'Escolha outra senha (essa é reservada).';
    return null;
  }

  async function continuar() {
    const erro = validar();

    if (erro) {
      Alert.alert('Atenção', erro);
      return;
    }

    const resultado = await cadastrarUsuario({
      nome: nome.trim(),
      email,
      senha,
    });

    if (resultado === 'email-existente') {
      Alert.alert('Atenção', 'Já existe uma conta com esse e-mail.');
      return;
    }

    router.push('/planos');
  }

  return (
    <KeyboardAvoidingView
      style={styles.tela}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          onPress={() => router.back()}
          style={styles.voltar}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </Pressable>

        <View style={styles.card}>
          <View style={styles.headerSpacing}>
            <Text style={styles.titulo} accessibilityRole="header">
              Cadastro de alunos
            </Text>
            <Text style={styles.subtitulo}>
              Preencha seus dados para começar a treinar
            </Text>
          </View>

          <Campo
            label="Nome Completo"
            placeholder="Digite seu nome"
            icone="person-outline"
            autoCapitalize="words"
            value={nome}
            onChangeText={setNome}
          />

          <Campo
            label="Data de Nascimento"
            placeholder="DD/MM/AAAA"
            icone="calendar-outline"
            accessibilityHint="Digite dia, mês e ano"
            value={nascimento}
            onChangeText={(texto) => setNascimento(formatarData(texto))}
            keyboardType="numeric"
            maxLength={10}
          />

          <Campo
            label="CPF"
            placeholder="000.000.000-00"
            icone="card-outline"
            value={cpf}
            onChangeText={(texto) => setCpf(formatarCPF(texto))}
            keyboardType="numeric"
            maxLength={14}
          />

          <CampoTelefone
            value={telefone}
            onChangeText={setTelefone}
            pais={pais}
            onChangePais={setPais}
          />

          <Campo
            label="E-mail"
            placeholder="Digite seu e-mail"
            icone="mail-outline"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <Campo
            label="Senha"
            placeholder="Mínimo de 6 caracteres"
            icone="lock-closed-outline"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry={!verSenha}
            direita={
              <Pressable
                onPress={() => setVerSenha(!verSenha)}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel={
                  verSenha ? 'Ocultar senha' : 'Mostrar senha'
                }
              >
                <Ionicons
                  name={verSenha ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color="#94A3B8"
                />
              </Pressable>
            }
          />

          <Campo
            label="Confirmar senha"
            placeholder="Repita sua senha"
            icone="shield-checkmark-outline"
            value={confirmar}
            onChangeText={setConfirmar}
            secureTextEntry={!verConfirmar}
            direita={
              <Pressable
                onPress={() => setVerConfirmar(!verConfirmar)}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel={
                  verConfirmar
                    ? 'Ocultar confirmação de senha'
                    : 'Mostrar confirmação de senha'
                }
              >
                <Ionicons
                  name={verConfirmar ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color="#94A3B8"
                />
              </Pressable>
            }
          />

          <Pressable
            style={styles.botao}
            onPress={continuar}
            accessibilityRole="button"
            accessibilityLabel="Continuar cadastro"
          >
            <Text style={styles.botaoTexto}>Continuar cadastro</Text>
          </Pressable>

          <View style={styles.loginContainer}>
            <Text style={styles.loginTexto}>Já tem uma conta?</Text>
            <Pressable
              onPress={() => router.replace('/login')}
              accessibilityRole="link"
              accessibilityLabel="Entrar"
            >
              <Text style={styles.loginLink}>Entrar</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.footerText}>HeliosFit • Treino & Performance</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
