import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import AlterarCartaoModal from '../components/AlterarCartaoModal';
import CalendarioRotina from '../components/CalendarioRotina';
import DayShake from '../components/DayShake';
import { PLANOS } from '../data/planos';
import { styles } from '../styles/DashBoard.styles';
import {
  sairDaSessao,
  salvarCartaoFinal,
  usuarioLogado,
} from '../utils/usuarios';

const TEXTO_GERENCIAR: Record<string, string> = {
  basic: 'Gerenciar Assinatura',
  fit: 'Gerenciar Plano',
  black: 'Gerenciar Plano',
};

export default function Dashboard() {
  const router = useRouter();
  const { plano: planoId } = useLocalSearchParams<{ plano?: string }>();

  const [nome, setNome] = useState('Aluno');
  const [cartaoFinal, setCartaoFinal] = useState<string | null>(null);
  const [modalCartao, setModalCartao] = useState(false);
  const [modalPlano, setModalPlano] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    usuarioLogado().then((u) => {
      if (!u) return;
      setNome(u.nome?.trim().split(' ')[0] || u.email.split('@')[0]);
      setCartaoFinal(u.cartaoFinal ?? null);
    });
  }, []);

  const plano = PLANOS.find((p) => p.id === planoId) ?? PLANOS[0];

  function trocarPlano(novoPlanoId: string, novoPlanoNome: string) {
    setModalPlano(false);
    if (novoPlanoId === plano.id) return;

    router.setParams({ plano: novoPlanoId });
    Alert.alert(
      'Plano atualizado',
      `Sua assinatura foi alterada para o Plano ${novoPlanoNome}!`
    );
  }

  async function sairDaConta() {
    setMenuAberto(false);
    await sairDaSessao();
    router.replace('/LoginScreen');
  }

  function salvarCartao(final: string, bandeira: string) {
    setCartaoFinal(final);
    salvarCartaoFinal(final);
    setModalCartao(false);
    Alert.alert(
      'Cartão atualizado',
      `${bandeira} final ${final} salvo com sucesso!`
    );
  }

  function cancelarPlano() {
    Alert.alert(
      'Cancelar plano',
      'Tem certeza que deseja cancelar seu plano?',
      [
        { text: 'Voltar', style: 'cancel' },
        {
          text: 'Cancelar plano',
          style: 'destructive',
          onPress: () => router.replace('/'),
        },
      ]
    );
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.conteudo}>
      <View style={styles.cabecalho}>
        <Pressable
          style={styles.cabecalhoBotao}
          onPress={() => setMenuAberto(true)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          accessibilityRole="button"
          accessibilityLabel="Abrir menu"
        >
          <Ionicons name="menu" size={22} color="#FFFFFF" />
        </Pressable>

        <Text style={styles.logo}>
          Academia<Text style={styles.logoGym}> Master</Text>
        </Text>

        <Pressable
          style={styles.cabecalhoBotao}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Notificações"
          onPress={() =>
            Alert.alert(
              'Notificações',
              'Você está em dia com seus treinos! Nenhuma nova notificação.'
            )
          }
        >
          <Ionicons name="notifications-outline" size={21} color="#FFFFFF" />
        </Pressable>
      </View>

      <View style={styles.corpo}>
        <View style={styles.saudacao}>
          <View style={styles.avatarContainer}>
            <Ionicons
              name="person"
              size={24}
              color="#38BDF8"
              importantForAccessibility="no"
            />
          </View>
          <View>
            <Text style={styles.saudacaoTexto} accessibilityRole="header">
              Olá, {nome}!
            </Text>
            <Text style={styles.saudacaoSubtitulo}>
              Bora manter a constância hoje
            </Text>
          </View>
        </View>

        <CalendarioRotina />

        <Pressable
          style={styles.botaoTreino}
          onPress={() => router.push('/minha-rotina')}
          accessibilityRole="button"
          accessibilityLabel="Personalizar seu treino"
        >
          <View style={styles.botaoTreinoEsquerda}>
            <MaterialCommunityIcons
              name="dumbbell"
              size={26}
              color="#FFFFFF"
              importantForAccessibility="no"
            />
            <Text style={styles.botaoTreinoTexto}>Personalizar seu treino</Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={22}
            color="#FFFFFF"
            importantForAccessibility="no"
          />
        </Pressable>

        <View style={styles.atalhos}>
          <Pressable
            onPress={() => router.push('/evolucao')}
            accessibilityRole="button"
            accessibilityLabel="Evolução. Periodização e amigos"
            style={({ pressed }) => [
              styles.atalho,
              pressed && styles.atalhoPressionado,
            ]}
          >
            <View style={styles.atalhoIcone}>
              <Ionicons
                name="stats-chart"
                size={20}
                color="#38BDF8"
                importantForAccessibility="no"
              />
            </View>
            <Text style={styles.atalhoTitulo}>Evolução</Text>
            <Text style={styles.atalhoSubtitulo}>Periodização e amigos</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/fotos-evolucao')}
            accessibilityRole="button"
            accessibilityLabel="Fotos. Registre seu progresso"
            style={({ pressed }) => [
              styles.atalho,
              pressed && styles.atalhoPressionado,
            ]}
          >
            <View style={styles.atalhoIcone}>
              <Ionicons
                name="camera-outline"
                size={20}
                color="#38BDF8"
                importantForAccessibility="no"
              />
            </View>
            <Text style={styles.atalhoTitulo}>Fotos</Text>
            <Text style={styles.atalhoSubtitulo}>Registre seu progresso</Text>
          </Pressable>
        </View>

        {plano.id === 'black' ? <DayShake /> : null}

        <View
          style={styles.cartaoDestaque}
          accessible
          accessibilityLabel={`Plano ${plano.nome}, ${plano.preco} por mês. Próxima renovação em 01 de maio de 2027. Status: ativo`}
        >
          <View style={styles.planoTopo}>
            <View>
              <View style={styles.selo}>
                <Text style={styles.seloTexto}>Assinatura Ativa</Text>
              </View>
              <Text style={styles.planoNome}>
                Plano <Text style={styles.planoNomeDestaque}>{plano.nome}</Text>
              </Text>
              <Text style={styles.planoPreco}>{plano.preco} / Mês</Text>
            </View>
            <View style={styles.estrelaBadge}>
              <Ionicons
                name="star"
                size={22}
                color="#38BDF8"
                importantForAccessibility="no"
              />
            </View>
          </View>

          <View style={styles.divisor} />

          <Text style={styles.rotulo}>PRÓXIMA RENOVAÇÃO</Text>
          <View style={styles.renovacao}>
            <Ionicons
              name="calendar-outline"
              size={18}
              color="#38BDF8"
              importantForAccessibility="no"
            />
            <Text style={styles.renovacaoData}>01 de Maio de 2027</Text>
          </View>
        </View>

        <View style={styles.cartao}>
          <Text style={styles.rotulo}>FORMA DE PAGAMENTO</Text>
          <View style={styles.pagLinha}>
            <View style={styles.pagInfo}>
              <Ionicons
                name="card-outline"
                size={24}
                color="#38BDF8"
                importantForAccessibility="no"
              />
              <Text
                style={styles.cartaoFinal}
                accessibilityLabel={
                  cartaoFinal
                    ? `Cartão com final ${cartaoFinal}`
                    : 'Nenhum cartão cadastrado'
                }
              >
                {cartaoFinal
                  ? `•••• •••• ${cartaoFinal}`
                  : 'Nenhum cartão cadastrado'}
              </Text>
            </View>
            <Pressable
              style={styles.botaoAlterar}
              onPress={() => setModalCartao(true)}
              accessibilityRole="button"
              accessibilityLabel="Alterar forma de pagamento"
            >
              <Text style={styles.botaoAlterarTexto}>Alterar</Text>
            </Pressable>
          </View>

          <View style={styles.divisor} />

          <Text style={styles.rotulo}>STATUS DO PLANO</Text>
          <View style={styles.statusLinha}>
            <View style={styles.ponto} />
            <Text style={styles.statusTexto}>Ativo</Text>
          </View>
        </View>

        <Pressable
          style={styles.botaoSecundario}
          onPress={() => setModalPlano(true)}
          accessibilityRole="button"
          accessibilityLabel={TEXTO_GERENCIAR[plano.id] ?? 'Gerenciar Plano'}
        >
          <Text style={styles.botaoSecundarioTexto}>
            {TEXTO_GERENCIAR[plano.id] ?? 'Gerenciar Plano'}
          </Text>
        </Pressable>

        <Pressable
          style={styles.cancelar}
          onPress={cancelarPlano}
          accessibilityRole="button"
          accessibilityLabel="Cancelar plano"
        >
          <Text style={styles.cancelarTexto}>Cancelar plano</Text>
        </Pressable>
      </View>

      <Modal
        visible={menuAberto}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuAberto(false)}
      >
        <Pressable
          style={styles.menuOverlay}
          onPress={() => setMenuAberto(false)}
        >
          <View style={styles.menuBox} accessibilityViewIsModal>
            <Pressable
              style={styles.menuItem}
              onPress={() => {
                setMenuAberto(false);
                router.push('/acessibilidade');
              }}
              accessibilityRole="button"
              accessibilityLabel="Configurações de acessibilidade"
            >
              <Ionicons
                name="accessibility-outline"
                size={20}
                color="#38BDF8"
              />
              <Text style={styles.menuItemTexto}>Acessibilidade</Text>
            </Pressable>

            <Pressable
              style={styles.menuItem}
              onPress={sairDaConta}
              accessibilityRole="button"
              accessibilityLabel="Sair da conta"
            >
              <Ionicons name="log-out-outline" size={20} color="#FB7185" />
              <Text style={styles.menuItemSairTexto}>Sair</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      <Modal
        visible={modalPlano}
        transparent
        animationType="slide"
        onRequestClose={() => setModalPlano(false)}
      >
        <Pressable
          style={styles.planoModalOverlay}
          onPress={() => setModalPlano(false)}
        >
          <Pressable
            style={styles.planoModalBox}
            onPress={() => {}}
            accessibilityViewIsModal
          >
            <View style={styles.planoModalTopo}>
              <Text style={styles.planoModalTitulo}>Gerenciar Plano</Text>
              <Pressable
                onPress={() => setModalPlano(false)}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Fechar janela de planos"
              >
                <Ionicons name="close" size={24} color="#FFFFFF" />
              </Pressable>
            </View>

            <Text style={styles.planoModalSubtitulo}>
              Escolha o plano ideal para os seus treinos:
            </Text>

            {PLANOS.map((item) => {
              const ativo = item.id === plano.id;
              return (
                <Pressable
                  key={item.id}
                  style={[styles.planoOpcao, ativo && styles.planoOpcaoAtivo]}
                  onPress={() => trocarPlano(item.id, item.nome)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: ativo }}
                >
                  <View>
                    <Text style={styles.planoOpcaoNome}>Plano {item.nome}</Text>
                    <Text style={styles.planoOpcaoPreco}>
                      {item.preco} / Mês
                    </Text>
                  </View>

                  {ativo ? (
                    <View style={styles.planoBadgeAtual}>
                      <Text style={styles.planoBadgeAtualTexto}>Atual</Text>
                    </View>
                  ) : (
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color="#38BDF8"
                    />
                  )}
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>

      <AlterarCartaoModal
        visible={modalCartao}
        onClose={() => setModalCartao(false)}
        onSalvar={salvarCartao}
      />
    </ScrollView>
  );
}
