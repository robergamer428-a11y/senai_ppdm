import { 
  Text, 
  View, 
  FlatList, 
  StyleSheet, 
  Image, 
  SafeAreaView,
  StatusBar 
} from "react-native";

import Header from './componentes/Header';
import tarefas from './dados/tarefas';

function ItemTarefa({ item }) {

  const statusColor =
    item.status === 'Concluído'
      ? '#22C55E'
      : item.status === 'Em andamento'
      ? '#F59E0B'
      : '#EF4444';

  return (
    <View style={estilos.card}>

      <Image
        source={{ uri: item.photo }}
        style={estilos.foto}
      />

      <View style={estilos.overlay} />

      <View style={estilos.conteudo}>

        <View style={estilos.topoCard}>

          <Text style={estilos.titulo}>
            {item.title}
          </Text>

          <View style={[estilos.statusBox, { backgroundColor: statusColor }]}>
            <Text style={estilos.status}>
              {item.status}
            </Text>
          </View>

        </View>

        <Text style={estilos.desc}>
          {item.description}
        </Text>

      </View>
    </View>
  );
}

export default function Index() {
  return (
    <SafeAreaView style={estilos.container}>

      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <Header titulo='Senai Tasks' />

      <FlatList
        data={tarefas}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ItemTarefa item={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A'
  },

  card: {
    backgroundColor: '#1E293B',
    marginHorizontal: 16,
    marginTop: 18,
    borderRadius: 24,
    overflow: 'hidden',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,

    elevation: 10
  },

  foto: {
    width: '100%',
    height: 220
  },

  overlay: {
    position: 'absolute',
    width: '100%',
    height: 220,
    backgroundColor: 'rgba(0,0,0,0.25)'
  },

  conteudo: {
    padding: 18
  },

  topoCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10
  },

  titulo: {
    flex: 1,
    fontSize: 22,
    fontWeight: '800',
    color: '#F8FAFC'
  },

  statusBox: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 30
  },

  status: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },

  desc: {
    marginTop: 14,
    fontSize: 15,
    color: '#CBD5E1',
    lineHeight: 24
  }
});