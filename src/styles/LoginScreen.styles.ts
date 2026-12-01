import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1220', // Base azul escuro do seu README
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 110,
    paddingBottom: 32,
  },

  backButton: {
    position: 'absolute',
    top: 22,
    left: 20,
    padding: 6,
    zIndex: 10,
  },

  card: {
    backgroundColor: '#111C33', // Um tom acima do fundo para destacar o card
    borderWidth: 1,
    borderColor: '#1E3A8A', // Azul royal do seu banner
    borderTopWidth: 3,
    borderTopColor: '#2563EB', // Detalhe superior na cor do cachecol do Shiny Greninja
    borderRadius: 20,
    padding: 22,
  },

  headerSpacing: {
    alignItems: 'center',
    marginBottom: 24,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },

  subtitle: {
    color: '#E2E8F0', // Mesma cor de texto do seu README
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.75,
  },

  label: {
    color: '#E2E8F0',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0B1220', // Contraste interno dentro do card
    borderWidth: 1,
    borderColor: '#1E3A8A',
    borderRadius: 12,
    minHeight: 52,
    paddingHorizontal: 14,
    marginBottom: 16,
  },

  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0B1220',
    borderWidth: 1,
    borderColor: '#1E3A8A',
    borderRadius: 12,
    minHeight: 52,
    paddingHorizontal: 14,
    marginBottom: 24,
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
  },

  button: {
    backgroundColor: '#2563EB', // Azul vibrante do degradê do banner
    borderRadius: 12,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#38BDF8', // Brilho ciano sutil na borda do botão
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },

  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
    gap: 6,
  },

  registerText: {
    color: '#E2E8F0',
    fontSize: 14,
    opacity: 0.8,
  },

  registerLink: {
    color: '#FB7185', // Rosa/vermelho do cachecol para chamar atenção na ação secundária
    fontSize: 14,
    fontWeight: '700',
  },

  footerText: {
    color: '#38BDF8',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 32,
    opacity: 0.6,
  },
});
