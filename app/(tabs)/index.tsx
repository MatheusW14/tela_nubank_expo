import React from 'react';
import { ScrollView, StyleProp, StyleSheet, Text, TextInput, TouchableOpacity, View, ViewStyle } from 'react-native';
// Note: I'm keeping all the icon families for consistency and to replicate the look of having multiple icons available.
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

// Component for a skeleton line of text (cinza)
const SkeletonTextLine = ({ width = '80%', style }: { width?: number | string; style?: StyleProp<ViewStyle> }) => (
  <View style={[styles.skeletonTextLine, { width: typeof width === 'string' ? parseFloat(width) : width }, style]} />
);

// Component for a skeleton circle (profile pic - cinza)
const SkeletonCircle = ({ size = 60, style }: { size?: number; style?: object }) => (
  <View style={[styles.skeletonCircle, { width: size, height: size, borderRadius: size / 2 }, style]} />
);

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* 1. Purple Header (Seção Superior na foto) */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          {/* Círculo de esqueleto para a foto de perfil (semi-transparente) */}
          <SkeletonCircle size={40} style={styles.headerProfilePicPlaceholder} />
          
          {/* Quadrados de esqueleto para os ícones (semi-transparente) */}
          <View style={styles.headerIcons}>
            <View style={styles.skeletonIconBox}>
              <Ionicons name="notifications-outline" size={20} color="white" />
            </View>
            <View style={[styles.skeletonIconBox, { marginLeft: 15 }]}>
              <Ionicons name="settings-outline" size={20} color="white" />
            </View>
          </View>
        </View>
        
        {/* 2. Barra de Pesquisa Branca (com o texto exato da foto) */}
        <View style={styles.searchBar}>
          <FontAwesome5 name="flag-usa" size={20} color="#333" />
          <TextInput 
            placeholder="Enviar para EUA: Enviar para EUA: Insira o valor ou contato" 
            style={styles.searchInput} 
            placeholderTextColor="#8e8e93"
          />
        </View>
      </View>

      {/* 3. Conteúdo Principal (Tema Escuro/Preto) */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Banner Branco: "Configurar Transferência Rápida" */}
        <View style={styles.whiteBanner}>
          <Text style={styles.bannerText}>Configurar Transferência Rápida</Text>
          <Ionicons name="chevron-forward" size={20} color="#7F00FF" />
        </View>

        {/* Filtros de Moeda */}
        <View style={styles.filtersContainer}>
          {/* USD Ativo */}
          <TouchableOpacity style={[styles.filterChip, styles.activeFilterUSD]}>
            <View style={[styles.filterDot, { backgroundColor: '#FFD700' }]} />
            <Text style={styles.filterTextActive}>USD</Text>
          </TouchableOpacity>
          {/* EUR Ativo */}
          <TouchableOpacity style={[styles.filterChip, styles.activeFilterEUR]}>
            <View style={[styles.filterDot, { backgroundColor: '#007AFF' }]} />
            <Text style={styles.filterTextActive}>EUR</Text>
          </TouchableOpacity>
          {/* GBP Escuro */}
          <TouchableOpacity style={styles.filterChip}>
            <Text style={styles.filterText}>GBP</Text>
          </TouchableOpacity>
        </View>

        {/* Seção de Contatos Recentes (Estilo Esqueleto) */}
        <View style={styles.section}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {[1, 2, 3, 4, 5].map((_, index) => (
              <View key={index} style={styles.contactItemSkeleton}>
                <SkeletonCircle size={60} style={{}} />
                <SkeletonTextLine width="40%" style={{ marginTop: 8 }} />
                <SkeletonTextLine width="30%" style={{}} />
                <SkeletonTextLine width="20%" style={{}} />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Bloco de Ação: Enviar Dinheiro (Estilo Esqueleto) */}
        <View style={styles.actionBlockSkeleton}>
          <View style={styles.skeletonActionContent}>
            <SkeletonTextLine width="60%" style={{ height: 18 }} />
            <SkeletonTextLine width="90%" style={{ height: 12, marginTop: 8 }} />
          </View>
          <Ionicons name="chevron-forward" size={24} color="#7F00FF" />
        </View>

        {/* Bloco de Ação: Taxas de Câmbio (Estilo Esqueleto) */}
        <View style={styles.actionBlockSkeleton}>
          <View style={styles.skeletonActionContent}>
            <SkeletonTextLine width="70%" style={{ height: 18 }} />
            <SkeletonTextLine width="95%" style={{ height: 12, marginTop: 8 }} />
          </View>
          <MaterialCommunityIcons name="refresh" size={24} color="#7F00FF" />
        </View>

        {/* Indicador de Página */}
        <View style={styles.pagination}>
          <View style={[styles.pageDot, styles.pageDotActive]} />
          <View style={styles.pageDot} />
          <View style={styles.pageDot} />
        </View>

        {/* Banner Branco Inferior: "Ver Todo o Histórico" */}
        <View style={styles.whiteBannerBottom}>
          <Text style={styles.bannerText}>Ver Todo o Histórico</Text>
          <Ionicons name="chevron-forward" size={20} color="#7F00FF" />
        </View>

      </ScrollView>

      {/* 4. Barra de Navegação Flutuante Arredondada (Replicando o visual da foto perfeitamente) */}
      <View style={styles.navContainer}>
        {/* Esta barra escura e flutuante está desenhada *dentro* da tela, para imitar a foto projetada. */}
        <View style={styles.floatingNav}>
          <TouchableOpacity style={styles.navItem}>
            <MaterialCommunityIcons name="swap-vertical" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <MaterialCommunityIcons name="currency-usd" size={24} color="white" />
          </TouchableOpacity>
          
          {/* CORREÇÃO PARA A IMAGEM 9: Estou usando bag-handle-outline (nome válido para Ionicons). */}
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="bag-handle-outline" size={24} color="white" />
          </TouchableOpacity>
          
          {/* O quarto item (smartphone) está selecionado na foto. */}
          <TouchableOpacity style={styles.navItem}>
            <View style={styles.selectedIconCircle}>
              <Ionicons name="phone-portrait-outline" size={24} color="white" />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: 'black' // Fundo preto
  },
  header: { 
    backgroundColor: '#7F00FF', // Roxo exato da foto projetada
    padding: 20, 
    paddingTop: 60, // Espaço para a barra de status do celular
    paddingBottom: 20
  },
  headerTop: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: 20
  },
  headerProfilePicPlaceholder: { 
    backgroundColor: 'rgba(255, 255, 255, 0.3)' // Semi-transparente
  },
  headerIcons: { 
    flexDirection: 'row' 
  },
  skeletonIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  searchBar: { 
    flexDirection: 'row', 
    backgroundColor: 'white', 
    borderRadius: 12, // Bordas menos arredondadas como no print
    padding: 12, 
    alignItems: 'center' 
  },
  searchInput: { 
    flex: 1, 
    marginLeft: 10,
    fontSize: 16
  },
  content: { 
    flex: 1, 
    paddingHorizontal: 20 
  },
  whiteBanner: { 
    backgroundColor: 'white', 
    borderRadius: 12, 
    padding: 15, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 25 
  },
  whiteBannerBottom: {
    backgroundColor: 'white', 
    borderRadius: 12, 
    padding: 15, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 100 // Espaço para a barra flutuante
  },
  bannerText: { 
    fontSize: 16, 
    fontWeight: 'bold',
    color: '#000'
  },
  filtersContainer: { 
    flexDirection: 'row', 
    marginBottom: 25 
  },
  filterChip: { 
    paddingVertical: 8, 
    paddingHorizontal: 15, 
    borderRadius: 20, 
    backgroundColor: '#1c1c1e', // Fundo escuro para os filtros
    marginRight: 10,
    flexDirection: 'row',
    alignItems: 'center'
  },
  activeFilterUSD: {
    borderColor: '#FFD700', // Borda amarela/ouro
    borderWidth: 1,
  },
  activeFilterEUR: {
    borderColor: '#007AFF', // Borda azul
    borderWidth: 1,
  },
  filterDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8
  },
  filterTextActive: { 
    color: 'white',
    fontWeight: 'bold'
  },
  filterText: { 
    color: '#8e8e93',
  },
  section: { 
    marginBottom: 25 
  },
  contactItemSkeleton: { 
    alignItems: 'center', 
    marginRight: 20 
  },
  actionBlockSkeleton: { 
    backgroundColor: '#1c1c1e', // Cinza escuro
    borderRadius: 12, 
    padding: 20, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 15 
  },
  skeletonActionContent: {
    flex: 1,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 15,
  },
  pageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#333',
    marginHorizontal: 5,
  },
  pageDotActive: {
    backgroundColor: '#fff',
  },
  skeletonTextLine: {
    height: 10,
    backgroundColor: '#333', // Cinza escuro para as linhas de texto
    borderRadius: 5,
    marginVertical: 4
  },
  skeletonCircle: {
    backgroundColor: '#333', // Cinza escuro para os círculos de perfil
  },
  navContainer: {
    position: 'absolute', // Barra flutuante
    bottom: 20,
    left: 20,
    right: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingNav: {
    flexDirection: 'row',
    backgroundColor: '#1c1c1e', // Fundo cinza escuro
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 35, // Bordas muito arredondadas
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  navItem: {
    alignItems: 'center',
    padding: 10,
  },
  selectedIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#7F00FF', // Destaque roxo para o ícone selecionado
    justifyContent: 'center',
    alignItems: 'center'
  },
});