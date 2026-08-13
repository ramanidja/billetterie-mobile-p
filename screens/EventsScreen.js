import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import client from '../api/client';

const COULEURS_CATEGORIE = {
  concert: '#F5A623',
  sport: '#00C896',
  concours: '#FF6B6B',
  restauration: '#7C9EFF',
  autre: '#C9A0FF',
};

function CarteEvenement({ evenement }) {
  const couleur = COULEURS_CATEGORIE[evenement.categorie] || '#F5A623';
  const date = new Date(evenement.dateEvenement);
  const dateFormatee = date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
  });

  return (
    <TouchableOpacity style={styles.carte} activeOpacity={0.8}>
      <View style={[styles.badgeCategorie, { backgroundColor: couleur + '22' }]}>
        <Text style={[styles.texteCategorie, { color: couleur }]}>
          {evenement.categorie.toUpperCase()}
        </Text>
      </View>

      <Text style={styles.titreCarte}>{evenement.titre}</Text>
      <Text style={styles.lieuCarte}>📍 {evenement.lieu}</Text>

      <View style={styles.piedCarte}>
        <View>
          <Text style={styles.labelPetit}>DATE</Text>
          <Text style={styles.valeurPetit}>{dateFormatee}</Text>
        </View>
        <View>
          <Text style={styles.labelPetit}>PLACES</Text>
          <Text style={styles.valeurPetit}>{evenement.placesDisponibles}</Text>
        </View>
        <View style={styles.prixConteneur}>
          <Text style={styles.prix}>{Number(evenement.prix).toLocaleString('fr-FR')} F</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function EventsScreen({ route }) {
  const { utilisateur } = route.params || {};
  const [evenements, setEvenements] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [rafraichissement, setRafraichissement] = useState(false);

  const chargerEvenements = useCallback(async () => {
    try {
      const reponse = await client.get('/events');
      setEvenements(reponse.data);
    } catch (erreur) {
      console.log('Erreur de chargement', erreur.message);
    } finally {
      setChargement(false);
      setRafraichissement(false);
    }
  }, []);

  useEffect(() => {
    chargerEvenements();
  }, [chargerEvenements]);

  const onRefresh = () => {
    setRafraichissement(true);
    chargerEvenements();
  };

  return (
    <LinearGradient colors={['#13111C', '#1E1B2E']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.bonjour}>Bonjour {utilisateur?.nom?.split(' ')[0] || ''} 👋</Text>
        <Text style={styles.titre}>Événements à venir</Text>
      </View>

      {chargement ? (
        <ActivityIndicator color="#F5A623" size="large" style={{ marginTop: 60 }} />
      ) : evenements.length === 0 ? (
        <View style={styles.vide}>
          <Text style={styles.videTitre}>Rien à afficher pour l'instant</Text>
          <Text style={styles.videTexte}>
            Les événements validés par notre équipe apparaîtront ici.
          </Text>
        </View>
      ) : (
        <FlatList
          data={evenements}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CarteEvenement evenement={item} />}
          contentContainerStyle={styles.liste}
          refreshControl={
            <RefreshControl refreshing={rafraichissement} onRefresh={onRefresh} tintColor="#F5A623" />
          }
        />
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 20 },
  bonjour: { color: '#9C98B0', fontSize: 15, marginBottom: 6 },
  titre: { color: '#F5F0E8', fontSize: 28, fontWeight: '800' },
  liste: { paddingHorizontal: 20, paddingBottom: 40 },
  carte: {
    backgroundColor: '#211E30',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2E2A42',
  },
  badgeCategorie: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginBottom: 12,
  },
  texteCategorie: { fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },
  titreCarte: { color: '#F5F0E8', fontSize: 19, fontWeight: '700', marginBottom: 6 },
  lieuCarte: { color: '#9C98B0', fontSize: 14, marginBottom: 18 },
  piedCarte: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#2E2A42',
    paddingTop: 14,
  },
  labelPetit: { color: '#6B6880', fontSize: 10, fontWeight: '700', letterSpacing: 0.5, marginBottom: 4 },
  valeurPetit: { color: '#F5F0E8', fontSize: 14, fontWeight: '600' },
  prixConteneur: { marginLeft: 'auto' },
  prix: { color: '#F5A623', fontSize: 18, fontWeight: '800' },
  vide: { alignItems: 'center', marginTop: 80, paddingHorizontal: 40 },
  videTitre: { color: '#F5F0E8', fontSize: 17, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  videTexte: { color: '#9C98B0', fontSize: 14, textAlign: 'center', lineHeight: 20 },
});