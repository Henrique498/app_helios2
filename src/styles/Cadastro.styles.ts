import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#0B1220',
  },

  conteudo: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 110, // Espaço reservado para a logo universal do _layout.tsx
    paddingBottom: 40,
  },

  voltar: {
    position: 'absolute',
    top: 22,
    left: 20,
    padding: 6,
    zIndex: 10,
  },

  card: {
    backgroundColor: '#111C33',
    borderWidth: 1,
    borderColor: '#1E3A8A',
    borderTopWidth: 3,
    borderTopColor: '#2563EB', // Detalhe do cachecol do Shiny Greninja
    borderRadius: 20,
    padding: 22,
  },

  headerSpacing: {
    alignItems: 'center',
    marginBottom: 24,
  },

  titulo: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },

  subtitulo: {
    color: '#E2E8F0',
    fontSize: 13,
    textAlign: 'center',
    opacity: 0.75,
  },

  campo: {
    marginBottom: 16,
  },

  label: {
    color: '#E2E8F0',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0B1220',
    borderWidth: 1,
    borderColor: '#1E3A8A',
    borderRadius: 12,
    paddingHorizontal: 14,
    minHeight: 52,
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
  },

  botao: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#38BDF8',
  },

  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },

  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    gap: 6,
  },

  loginTexto: {
    color: '#E2E8F0',
    fontSize: 14,
    opacity: 0.8,
  },

  loginLink: {
    color: '#FB7185', // Destaque na cor do cachecol
    fontSize: 14,
    fontWeight: '700',
  },

  footerText: {
    color: '#38BDF8',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 28,
    opacity: 0.6,
  },
});
