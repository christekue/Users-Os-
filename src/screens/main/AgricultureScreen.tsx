import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Card from '../../components/common/Card';

interface MeteoData {
  ville: string;
  temperature: number;
  condition: string;
  humidite: number;
  vent: number;
  previsions: {
    jour: string;
    temp_min: number;
    temp_max: number;
    condition: string;
  }[];
}

interface PrixMarche {
  produit: string;
  prix: number;
  unite: string;
  variation: number;
  marche: string;
}

const AgricultureScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState('meteo');

  const [meteoData] = useState<MeteoData>({
    ville: 'Châteauroux',
    temperature: 12,
    condition: 'Nuageux',
    humidite: 78,
    vent: 15,
    previsions: [
      {jour: 'Demain', temp_min: 8, temp_max: 15, condition: 'Pluie'},
      {jour: 'Mer.', temp_min: 10, temp_max: 18, condition: 'Ensoleillé'},
      {jour: 'Jeu.', temp_min: 12, temp_max: 20, condition: 'Nuageux'},
      {jour: 'Ven.', temp_min: 9, temp_max: 16, condition: 'Pluie'},
    ],
  });

  const [prixMarches] = useState<PrixMarche[]>([
    {
      produit: 'Blé tendre',
      prix: 245.50,
      unite: '€/tonne',
      variation: 2.3,
      marche: 'Rouen',
    },
    {
      produit: 'Maïs',
      prix: 198.75,
      unite: '€/tonne',
      variation: -1.2,
      marche: 'Bordeaux',
    },
    {
      produit: 'Colza',
      prix: 412.00,
      unite: '€/tonne',
      variation: 0.8,
      marche: 'Châlons',
    },
    {
      produit: 'Orge',
      prix: 215.25,
      unite: '€/tonne',
      variation: 1.5,
      marche: 'Rouen',
    },
    {
      produit: 'Lait',
      prix: 0.385,
      unite: '€/litre',
      variation: -0.5,
      marche: 'National',
    },
  ]);

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulation du rechargement des données
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'ensoleillé':
        return 'wb-sunny';
      case 'nuageux':
        return 'cloud';
      case 'pluie':
        return 'grain';
      default:
        return 'wb-cloudy';
    }
  };

  const formatVariation = (variation: number) => {
    const sign = variation > 0 ? '+' : '';
    return `${sign}${variation.toFixed(1)}%`;
  };

  const renderMeteoContent = () => (
    <>
      {/* Météo actuelle */}
      <Card style={styles.currentWeatherCard}>
        <View style={styles.currentWeatherHeader}>
          <View>
            <Text style={styles.cityName}>{meteoData.ville}</Text>
            <Text style={styles.currentTemp}>{meteoData.temperature}°C</Text>
            <Text style={styles.weatherCondition}>{meteoData.condition}</Text>
          </View>
          <Icon
            name={getWeatherIcon(meteoData.condition)}
            size={60}
            color="#2E7D32"
          />
        </View>
        <View style={styles.weatherDetails}>
          <View style={styles.weatherDetailItem}>
            <Icon name="opacity" size={20} color="#666" />
            <Text style={styles.weatherDetailText}>{meteoData.humidite}%</Text>
          </View>
          <View style={styles.weatherDetailItem}>
            <Icon name="air" size={20} color="#666" />
            <Text style={styles.weatherDetailText}>{meteoData.vent} km/h</Text>
          </View>
        </View>
      </Card>

      {/* Prévisions */}
      <Card>
        <Text style={styles.sectionTitle}>Prévisions 4 jours</Text>
        {meteoData.previsions.map((prev, index) => (
          <View key={index} style={styles.forecastItem}>
            <Text style={styles.forecastDay}>{prev.jour}</Text>
            <Icon
              name={getWeatherIcon(prev.condition)}
              size={24}
              color="#2E7D32"
            />
            <Text style={styles.forecastCondition}>{prev.condition}</Text>
            <Text style={styles.forecastTemp}>
              {prev.temp_min}° / {prev.temp_max}°
            </Text>
          </View>
        ))}
      </Card>

      {/* Conseils agricoles */}
      <Card>
        <Text style={styles.sectionTitle}>Conseils du jour</Text>
        <View style={styles.adviceItem}>
          <Icon name="warning" size={20} color="#FF9800" />
          <Text style={styles.adviceText}>
            Risque de pluie demain - Reporter les traitements phytosanitaires
          </Text>
        </View>
        <View style={styles.adviceItem}>
          <Icon name="info" size={20} color="#2196F3" />
          <Text style={styles.adviceText}>
            Conditions favorables pour les semis de printemps cette semaine
          </Text>
        </View>
      </Card>
    </>
  );

  const renderPrixContent = () => (
    <>
      <Card>
        <Text style={styles.sectionTitle}>Prix des marchés</Text>
        <Text style={styles.sectionSubtitle}>
          Cours actualisés - {new Date().toLocaleDateString('fr-FR')}
        </Text>
        {prixMarches.map((prix, index) => (
          <View key={index} style={styles.priceItem}>
            <View style={styles.priceInfo}>
              <Text style={styles.productName}>{prix.produit}</Text>
              <Text style={styles.marketName}>{prix.marche}</Text>
            </View>
            <View style={styles.priceDetails}>
              <Text style={styles.priceValue}>
                {prix.prix.toFixed(2)} {prix.unite}
              </Text>
              <Text
                style={[
                  styles.priceVariation,
                  {color: prix.variation > 0 ? '#4CAF50' : '#F44336'},
                ]}>
                {formatVariation(prix.variation)}
              </Text>
            </View>
          </View>
        ))}
      </Card>

      {/* Alertes prix */}
      <Card>
        <Text style={styles.sectionTitle}>Alertes prix</Text>
        <TouchableOpacity
          style={styles.alertButton}
          onPress={() => Alert.alert('Info', 'Fonctionnalité à venir')}>
          <Icon name="add-alert" size={24} color="#2E7D32" />
          <Text style={styles.alertButtonText}>
            Créer une alerte de prix
          </Text>
        </TouchableOpacity>
        <Text style={styles.alertDescription}>
          Recevez des notifications quand les prix atteignent vos seuils
        </Text>
      </Card>
    </>
  );

  return (
    <View style={styles.container}>
      {/* Onglets */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'meteo' && styles.activeTab]}
          onPress={() => setSelectedTab('meteo')}>
          <Icon
            name="wb-sunny"
            size={20}
            color={selectedTab === 'meteo' ? 'white' : '#666'}
          />
          <Text
            style={[
              styles.tabText,
              selectedTab === 'meteo' && styles.activeTabText,
            ]}>
            Météo
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'prix' && styles.activeTab]}
          onPress={() => setSelectedTab('prix')}>
          <Icon
            name="trending-up"
            size={20}
            color={selectedTab === 'prix' ? 'white' : '#666'}
          />
          <Text
            style={[
              styles.tabText,
              selectedTab === 'prix' && styles.activeTabText,
            ]}>
            Prix
          </Text>
        </TouchableOpacity>
      </View>

      {/* Contenu */}
      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {selectedTab === 'meteo' ? renderMeteoContent() : renderPrixContent()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    backgroundColor: 'white',
  },
  activeTab: {
    backgroundColor: '#2E7D32',
  },
  tabText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: 'white',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  currentWeatherCard: {
    marginBottom: 16,
  },
  currentWeatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cityName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  currentTemp: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  weatherCondition: {
    fontSize: 16,
    color: '#666',
  },
  weatherDetails: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  weatherDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherDetailText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  forecastItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  forecastDay: {
    width: 60,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  forecastCondition: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: '#666',
  },
  forecastTemp: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  adviceItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  adviceText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  priceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  priceInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  marketName: {
    fontSize: 14,
    color: '#666',
  },
  priceDetails: {
    alignItems: 'flex-end',
  },
  priceValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  priceVariation: {
    fontSize: 14,
    fontWeight: '600',
  },
  alertButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8F5E8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  alertButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
  },
  alertDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default AgricultureScreen;