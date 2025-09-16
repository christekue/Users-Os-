import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Card from '../../components/common/Card';
import {useAuth} from '../../context/AuthContext';

interface CompteInfo {
  type: string;
  numero: string;
  solde: number;
  devise: string;
}

interface TransactionRecente {
  id: string;
  description: string;
  montant: number;
  date: string;
  type: 'credit' | 'debit';
}

const HomeScreen: React.FC = () => {
  const {user} = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [comptes, setComptes] = useState<CompteInfo[]>([
    {
      type: 'Compte Courant Agricole',
      numero: 'FR76 1234 5678 9012 3456',
      solde: 15420.50,
      devise: '€',
    },
    {
      type: 'Livret Épargne Rural',
      numero: 'FR76 1234 5678 9012 3457',
      solde: 8750.00,
      devise: '€',
    },
  ]);

  const [transactionsRecentes, setTransactionsRecentes] = useState<TransactionRecente[]>([
    {
      id: '1',
      description: 'Vente de céréales - Coopérative',
      montant: 2500.00,
      date: '2024-01-15',
      type: 'credit',
    },
    {
      id: '2',
      description: 'Achat semences - SEMAG',
      montant: -850.00,
      date: '2024-01-14',
      type: 'debit',
    },
    {
      id: '3',
      description: 'Subvention PAC',
      montant: 1200.00,
      date: '2024-01-12',
      type: 'credit',
    },
  ]);

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulation du rechargement des données
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const soldeTotal = comptes.reduce((total, compte) => total + compte.solde, 0);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      {/* En-tête avec salutation */}
      <LinearGradient colors={['#2E7D32', '#4CAF50']} style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Bonjour,</Text>
          <Text style={styles.userName}>{user?.nom || 'Utilisateur'}</Text>
          <Text style={styles.userType}>
            {user?.typeCompte === 'agriculteur' ? 'Agriculteur' :
             user?.typeCompte === 'entreprise_agricole' ? 'Entreprise Agricole' :
             'Coopérative'}
          </Text>
        </View>
      </LinearGradient>

      {/* Solde total */}
      <Card style={styles.soldeCard}>
        <Text style={styles.soldeLabel}>Solde total</Text>
        <Text style={styles.soldeAmount}>{formatCurrency(soldeTotal)}</Text>
        <View style={styles.soldeActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="send" size={20} color="#2E7D32" />
            <Text style={styles.actionButtonText}>Virer</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="get-app" size={20} color="#2E7D32" />
            <Text style={styles.actionButtonText}>Recevoir</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="history" size={20} color="#2E7D32" />
            <Text style={styles.actionButtonText}>Historique</Text>
          </TouchableOpacity>
        </View>
      </Card>

      {/* Mes comptes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mes comptes</Text>
        {comptes.map((compte, index) => (
          <Card key={index} style={styles.compteCard}>
            <View style={styles.compteHeader}>
              <Text style={styles.compteType}>{compte.type}</Text>
              <Text style={styles.compteSolde}>{formatCurrency(compte.solde)}</Text>
            </View>
            <Text style={styles.compteNumero}>{compte.numero}</Text>
          </Card>
        ))}
      </View>

      {/* Raccourcis services agricoles */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Services agricoles</Text>
        <View style={styles.servicesGrid}>
          <TouchableOpacity style={styles.serviceCard}>
            <Icon name="cloud" size={30} color="#2E7D32" />
            <Text style={styles.serviceText}>Météo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard}>
            <Icon name="trending-up" size={30} color="#2E7D32" />
            <Text style={styles.serviceText}>Prix marchés</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard}>
            <Icon name="account-balance" size={30} color="#2E7D32" />
            <Text style={styles.serviceText}>Prêts</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard}>
            <Icon name="assignment" size={30} color="#2E7D32" />
            <Text style={styles.serviceText}>Subventions</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Transactions récentes */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Transactions récentes</Text>
          <TouchableOpacity>
            <Text style={styles.voirTout}>Voir tout</Text>
          </TouchableOpacity>
        </View>
        {transactionsRecentes.map((transaction) => (
          <Card key={transaction.id} style={styles.transactionCard}>
            <View style={styles.transactionContent}>
              <View style={styles.transactionIcon}>
                <Icon
                  name={transaction.type === 'credit' ? 'add' : 'remove'}
                  size={20}
                  color={transaction.type === 'credit' ? '#4CAF50' : '#F44336'}
                />
              </View>
              <View style={styles.transactionDetails}>
                <Text style={styles.transactionDescription}>
                  {transaction.description}
                </Text>
                <Text style={styles.transactionDate}>
                  {formatDate(transaction.date)}
                </Text>
              </View>
              <Text
                style={[
                  styles.transactionAmount,
                  {color: transaction.type === 'credit' ? '#4CAF50' : '#F44336'},
                ]}>
                {transaction.type === 'credit' ? '+' : ''}
                {formatCurrency(Math.abs(transaction.montant))}
              </Text>
            </View>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 0,
  },
  headerContent: {
    alignItems: 'flex-start',
  },
  greeting: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginVertical: 4,
  },
  userType: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  soldeCard: {
    margin: 16,
    alignItems: 'center',
  },
  soldeLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  soldeAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 20,
  },
  soldeActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
  },
  actionButtonText: {
    marginTop: 4,
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '600',
  },
  section: {
    margin: 16,
    marginTop: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  voirTout: {
    color: '#2E7D32',
    fontWeight: '600',
  },
  compteCard: {
    marginBottom: 8,
  },
  compteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  compteType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  compteSolde: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  compteNumero: {
    fontSize: 14,
    color: '#666',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    width: '48%',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  serviceText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  transactionCard: {
    marginBottom: 8,
    padding: 15,
  },
  transactionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 14,
    color: '#666',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;