import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { styles } from '../styles/gestor.styles';
import { formatarCPF, formatarCREF, formatarData } from '../utils/formatadores';

const LISTA_ESPECIALIDADES = [
  'Musculação',
  'Dança',
  'Treinamento Funcional',
  'Crossfit',
  'Pilates',
  'Spinning / Bike',
  'Lutas / Artes Marciais',
  'Natação / Hidroginástica',
];

export default function CadastroInstrutorScreen() {
  const router = useRouter();

  const [nome, setNome] = useState('');
  const [nascimento, setNascimento] = useState('');
  const [cpf, setCpf] = useState('');
  const [cref, setCref] = useState('');
  const [especialidadesSelecionadas, setEspecialidadesSelecionadas] = useState<
    string[]
  >([]);
  const [modalEspecialidades, setModalEspecialidades] = useState(false);
  const [emailProf, setEmailProf] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [verSenha, setVerSenha] = useState(false);
  const [verConfirmar, setVerConfirmar] = useState(false);

  function alternarEspecialidade(item: string) {
    setEspecialidadesSelecionadas((prev) =>
      prev.includes(item) ? prev.filter((e) => e !== item) : [...prev, item]
    );
  }

  function aoCadastrar() {
    if (!nome.trim()) {
      Alert.alert('Atenção', 'Digite o nome completo do instrutor.');
      return;
    }
    if (nascimento.length < 10) {
      Alert.alert(
        'Atenção',
        'Digite a data de nascimento completa (DD/MM/AAAA).'
      );
      return;
    }
    if (cpf.length < 14) {
      Alert.alert('Atenção', 'Digite um CPF válido (000.000.000-00).');
      return;
    }
    if (!cref.trim()) {
      Alert.alert('Atenção', 'Informe o número do CREF do instrutor.');
      return;
    }
    if (especialidadesSelecionadas.length === 0) {
      Alert.alert('Atenção', 'Selecione pelo menos uma especialidade.');
      return;
    }
    if (!emailProf.trim() || !emailProf.includes('@')) {
      Alert.alert('Atenção', 'Digite um e-mail profissional válido.');
      return;
    }
    if (!senha.trim() || senha !== confirmarSenha) {
      Alert.alert('Atenção', 'As senhas não conferem ou estão vazias.');
      return;
    }

    Alert.alert(
      'Instrutor Cadastrado!',
      `${nome} (${especialidadesSelecionadas.join(', ')}) foi cadastrado com sucesso.\n\nPara entrar como instrutor no Login, use qualquer e-mail e a senha: 1234567`,
      [
        {
          text: 'Ir para o Login',
          onPress: () => router.replace('/LoginScreen'),
        },
      ]
    );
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
          onPress={() => router.replace('/LoginScreen')}
          style={styles.voltar}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Voltar para o login"
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </Pressable>

        <View style={styles.card}>
          <View style={styles.headerSpacing}>
            <Text style={styles.tituloPagina} accessibilityRole="header">
              Painel do Gestor
            </Text>
            <Text style={styles.subtitulo}>
              Cadastre um novo instrutor na equipe HeliosFit
            </Text>
          </View>

          <Text style={styles.secaoTitulo} accessibilityRole="header">
            DADOS PESSOAIS
          </Text>

          <View style={styles.campo}>
            <Text
              style={styles.label}
              importantForAccessibility="no"
              accessibilityElementsHidden
            >
              Nome completo
            </Text>
            <View style={styles.inputBox}>
              <Ionicons
                name="person-outline"
                size={20}
                color="#94A3B8"
                style={styles.inputIcon}
                importantForAccessibility="no"
                accessibilityElementsHidden
              />
              <TextInput
                style={styles.input}
                placeholder="Digite o nome completo"
                placeholderTextColor="#94A3B8"
                accessibilityLabel="Nome completo"
                autoCapitalize="words"
                value={nome}
                onChangeText={setNome}
              />
            </View>
          </View>

          <View style={styles.campo}>
            <Text
              style={styles.label}
              importantForAccessibility="no"
              accessibilityElementsHidden
            >
              Data de nascimento
            </Text>
            <View style={styles.inputBox}>
              <Ionicons
                name="calendar-outline"
                size={20}
                color="#94A3B8"
                style={styles.inputIcon}
                importantForAccessibility="no"
                accessibilityElementsHidden
              />
              <TextInput
                style={styles.input}
                placeholder="DD/MM/AAAA"
                placeholderTextColor="#94A3B8"
                accessibilityLabel="Data de nascimento"
                keyboardType="numeric"
                maxLength={10}
                value={nascimento}
                onChangeText={(txt) => setNascimento(formatarData(txt))}
              />
            </View>
          </View>

          <View style={styles.campo}>
            <Text
              style={styles.label}
              importantForAccessibility="no"
              accessibilityElementsHidden
            >
              CPF
            </Text>
            <View style={styles.inputBox}>
              <Ionicons
                name="card-outline"
                size={20}
                color="#94A3B8"
                style={styles.inputIcon}
                importantForAccessibility="no"
                accessibilityElementsHidden
              />
              <TextInput
                style={styles.input}
                placeholder="000.000.000-00"
                placeholderTextColor="#94A3B8"
                accessibilityLabel="CPF"
                keyboardType="numeric"
                maxLength={14}
                value={cpf}
                onChangeText={(txt) => setCpf(formatarCPF(txt))}
              />
            </View>
          </View>

          <Text style={styles.secaoTitulo} accessibilityRole="header">
            INFORMAÇÕES PROFISSIONAIS
          </Text>

          <View style={styles.campo}>
            <Text
              style={styles.label}
              importantForAccessibility="no"
              accessibilityElementsHidden
            >
              Número do CREF
            </Text>
            <View style={styles.inputBox}>
              <Ionicons
                name="ribbon-outline"
                size={20}
                color="#94A3B8"
                style={styles.inputIcon}
                importantForAccessibility="no"
                accessibilityElementsHidden
              />
              <TextInput
                style={styles.input}
                placeholder="CREF 000000-G/SP"
                placeholderTextColor="#94A3B8"
                accessibilityLabel="Número do CREF"
                autoCapitalize="characters"
                maxLength={16}
                value={cref}
                onChangeText={(txt) => setCref(formatarCREF(txt))}
              />
            </View>
          </View>

          <View style={styles.campo}>
            <Text
              style={styles.label}
              importantForAccessibility="no"
              accessibilityElementsHidden
            >
              Especialidades
            </Text>
            <Pressable
              style={styles.inputBox}
              onPress={() => setModalEspecialidades(true)}
              accessibilityRole="button"
              accessibilityLabel={`Especialidades: ${
                especialidadesSelecionadas.length
                  ? especialidadesSelecionadas.join(', ')
                  : 'nenhuma selecionada'
              }`}
              accessibilityHint="Toque para escolher"
            >
              <Ionicons
                name="barbell-outline"
                size={20}
                color="#94A3B8"
                style={styles.inputIcon}
                importantForAccessibility="no"
                accessibilityElementsHidden
              />
              <Text
                style={
                  especialidadesSelecionadas.length > 0
                    ? styles.dropdownTexto
                    : styles.dropdownPlaceholder
                }
                numberOfLines={1}
              >
                {especialidadesSelecionadas.length > 0
                  ? especialidadesSelecionadas.join(', ')
                  : 'Selecione as especialidades'}
              </Text>
              <Ionicons
                name="chevron-down"
                size={18}
                color="#94A3B8"
                importantForAccessibility="no"
                accessibilityElementsHidden
              />
            </Pressable>
          </View>

          <Text style={styles.secaoTitulo} accessibilityRole="header">
            CONTATO E ACESSO
          </Text>

          <View style={styles.campo}>
            <Text
              style={styles.label}
              importantForAccessibility="no"
              accessibilityElementsHidden
            >
              E-mail profissional
            </Text>
            <View style={styles.inputBox}>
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
                placeholder="instrutor@heliosfit.com"
                placeholderTextColor="#94A3B8"
                accessibilityLabel="E-mail profissional"
                keyboardType="email-address"
                autoCapitalize="none"
                value={emailProf}
                onChangeText={setEmailProf}
              />
            </View>
          </View>

          <View style={styles.campo}>
            <Text
              style={styles.label}
              importantForAccessibility="no"
              accessibilityElementsHidden
            >
              Senha de login
            </Text>
            <View style={styles.inputBox}>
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
                placeholder="Digite a senha de login"
                placeholderTextColor="#94A3B8"
                accessibilityLabel="Senha de login"
                secureTextEntry={!verSenha}
                value={senha}
                onChangeText={setSenha}
              />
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
            </View>
          </View>

          <View style={styles.campo}>
            <Text
              style={styles.label}
              importantForAccessibility="no"
              accessibilityElementsHidden
            >
              Confirmar senha
            </Text>
            <View style={styles.inputBox}>
              <Ionicons
                name="shield-checkmark-outline"
                size={20}
                color="#94A3B8"
                style={styles.inputIcon}
                importantForAccessibility="no"
                accessibilityElementsHidden
              />
              <TextInput
                style={styles.input}
                placeholder="Repita a senha"
                placeholderTextColor="#94A3B8"
                accessibilityLabel="Confirmar senha"
                secureTextEntry={!verConfirmar}
                value={confirmarSenha}
                onChangeText={setConfirmarSenha}
              />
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
            </View>
          </View>

          <Pressable
            style={styles.botaoPrincipal}
            onPress={aoCadastrar}
            accessibilityRole="button"
            accessibilityLabel="Cadastrar Instrutor"
          >
            <Text style={styles.botaoPrincipalTexto}>Cadastrar Instrutor</Text>
          </Pressable>
        </View>

        <Text style={styles.footerText}>HeliosFit • Treino & Performance</Text>

        <Modal
          visible={modalEspecialidades}
          transparent
          animationType="slide"
          onRequestClose={() => setModalEspecialidades(false)}
        >
          <Pressable
            style={styles.modalOverlay}
            onPress={() => setModalEspecialidades(false)}
          >
            <Pressable
              style={styles.modalBox}
              onPress={() => {}}
              accessibilityViewIsModal
            >
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitulo} accessibilityRole="header">
                  Selecione as Especialidades
                </Text>
                <Pressable
                  onPress={() => setModalEspecialidades(false)}
                  hitSlop={12}
                  accessibilityRole="button"
                  accessibilityLabel="Fechar"
                >
                  <Ionicons name="close" size={24} color="#94A3B8" />
                </Pressable>
              </View>

              <ScrollView showsVerticalScrollIndicator={false}>
                {LISTA_ESPECIALIDADES.map((item) => {
                  const selecionada = especialidadesSelecionadas.includes(item);
                  return (
                    <Pressable
                      key={item}
                      style={[
                        styles.opcaoItem,
                        selecionada && styles.opcaoItemAtiva,
                      ]}
                      onPress={() => alternarEspecialidade(item)}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: selecionada }}
                      accessibilityLabel={item}
                    >
                      <Text
                        style={[
                          styles.opcaoTexto,
                          selecionada && styles.opcaoTextoAtiva,
                        ]}
                      >
                        {item}
                      </Text>
                      <Ionicons
                        name={selecionada ? 'checkbox' : 'square-outline'}
                        size={22}
                        color={selecionada ? '#38BDF8' : '#94A3B8'}
                        importantForAccessibility="no"
                        accessibilityElementsHidden
                      />
                    </Pressable>
                  );
                })}
              </ScrollView>

              <Pressable
                style={styles.modalBotaoConfirmar}
                onPress={() => setModalEspecialidades(false)}
                accessibilityRole="button"
                accessibilityLabel="Confirmar especialidades"
              >
                <Text style={styles.modalBotaoConfirmarTexto}>Confirmar</Text>
              </Pressable>
            </Pressable>
          </Pressable>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
