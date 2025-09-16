import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

interface PretInfo {
  type: string;
  montantMax: number;
  tauxMin: number;
  dureeMax: number;
  description: string;
}

interface SubventionInfo {
  nom: string;
  type: string;
  montantMax: number;
  dateLimit: string;
  description: string;
  statut: 'disponible' | 'en_cours' | 'termine';
}

const ServicesScreen: React.FC = () => {
  const [showPretModal, setShowPretModal] = useState(false);
  const [showSubventionModal, setShowSubventionModal] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');

  const [pretData, setPretData] = useState({
    type: '',
    montant: '',
    duree: '',
    objet: '',
  });

  const [prets] = useState<PretInfo[]>([
    {
      type: 'Prêt Équipement Agricole',
      montantMax: 500000,
      tauxMin: 2.5,
      dureeMax: 10,
      description: 'Financement pour l\'achat de matériel agricole neuf ou d\'occasion',
    },
    {
      type: 'Prêt Installation Jeune Agriculteur',
      montantMax: 350000,
      tauxMin: 1.8,
      dureeMax: 15,
      description: 'Accompagnement financier pour l\'installation en agriculture',
    },
    {
      type: 'Prêt Foncier Agricole',
      montantMax: 800000,
      tauxMin: 2.2,
      dureeMax: 20,
      description: 'Acquisition de terres agricoles et bâtiments d\'exploitation',
    },
    {
      type: 'Prêt de Campagne',
      montantMax: 200000,
      tauxMin: 3.2,
      dureeMax: 1,
      description: 'Financement des besoins de trésorerie saisonniers',
    },
  ]);

  const [subventions] = useState<SubventionInfo[]>([
    {
      nom: 'Aide à la Conversion Bio',
      type: 'Transition écologique',
      montantMax: 12000,
      dateLimit: '2024-03-31',
      description: 'Soutien financier pour la conversion à l\'agriculture biologique',
      statut: 'disponible',
    },
    {
      nom: 'Prime Modernisation',
      type: 'Équipement',
      montantMax: 40000,
      dateLimit: '2024-06-30',
      description: 'Aide pour la modernisation des exploitations agricoles',
      statut: 'disponible',
    },
    {
      nom: 'Aide Jeune Agriculteur',
      type: 'Installation',
      montantMax: 50000,
      dateLimit: '2024-12-31',
      description: 'Dotation pour l\'installation des jeunes agriculteurs',
      statut: 'en_cours',
    },
    {
      nom: 'Aide Agro-environnementale',
      type: 'Environnement',
      montantMax: 8000,
      dateLimit: '2024-04-15',
      description: 'Mesures agro-environnementales et climatiques',
      statut: 'disponible',
    },
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const handlePretDemande = () => {
    if (!pretData.type || !pretData.montant || !pretData.duree) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    Alert.alert(
      'Demande envoyée',
      'Votre demande de prêt a été transmise. Un conseiller vous contactera sous 48h.',
      [
        {
          text: 'OK',
          onPress: () => {
            setShowPretModal(false);
            setPretData({type: '', montant: '', duree: '', objet: ''});
          },
        },
      ]
    );
  };

  const handleSubventionDemande = (subvention: SubventionInfo) => {
    Alert.alert(
      'Demande de subvention',
      `Souhaitez-vous faire une demande pour "${subvention.nom}" ?`,
      [
        {text: 'Annuler', style: 'cancel'},
        {
          text: 'Confirmer',
          onPress: () => {
            Alert.alert(
              'Demande envoyée',
              'Votre demande de subvention a été transmise. Vous recevrez un suivi par email.'
            );
          },
        },
      ]
    );
  };

  const getStatutColor = (statut: string) => {
    switch (statut) {
      case 'disponible':
        return '#4CAF50';
      case 'en_cours':
        return '#FF9800';
      case 'termine':
        return '#F44336';
      default:
        return '#666';
    }
  };

  const getStatutText = (statut: string) => {
    switch (statut) {
      case 'disponible':
        return 'Disponible';
      case 'en_cours':
        return 'En cours';
      case 'termine':
        return 'Terminé';
      default:
        return statut;
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Services bancaires */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Services bancaires</Text>
        <View style={styles.servicesGrid}>
          <TouchableOpacity style={styles.serviceCard}>
            <Icon name="credit-card" size={30} color="#2E7D32" />
            <Text style={styles.serviceTitle}>Carte agricole</Text>
            <Text style={styles.serviceDescription}>
              Carte de paiement avec avantages spéciaux
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard}>
            <Icon name="account-balance" size={30} color="#2E7D32" />
            <Text style={styles.serviceTitle}>Assurance récolte</Text>
            <Text style={styles.serviceDescription}>
              Protection contre les aléas climatiques
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard}>
            <Icon name="trending-up" size={30} color="#2E7D32" />
            <Text style={styles.serviceTitle}>Épargne rurale</Text>
            <Text style={styles.serviceDescription}>
              Solutions d'épargne adaptées
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard}>
            <Icon name="business" size={30} color="#2E7D32" />
            <Text style={styles.serviceTitle}>Conseil fiscal</Text>
            <Text style={styles.serviceDescription}>
              Optimisation fiscale agricole
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Prêts agricoles */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Prêts agricoles</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setShowPretModal(true)}>
            <Icon name="add" size={20} color="white" />
            <Text style={styles.addButtonText}>Demander</Text>
          </TouchableOpacity>
        </View>

        {prets.map((pret, index) => (
          <Card key={index} style={styles.pretCard}>
            <Text style={styles.pretTitle}>{pret.type}</Text>
            <Text style={styles.pretDescription}>{pret.description}</Text>
            <View style={styles.pretDetails}>
              <View style={styles.pretDetailItem}>
                <Text style={styles.pretDetailLabel}>Montant max</Text>
                <Text style={styles.pretDetailValue}>
                  {formatCurrency(pret.montantMax)}
                </Text>
              </View>
              <View style={styles.pretDetailItem}>
                <Text style={styles.pretDetailLabel}>Taux à partir de</Text>
                <Text style={styles.pretDetailValue}>{pret.tauxMin}%</Text>
              </View>
              <View style={styles.pretDetailItem}>
                <Text style={styles.pretDetailLabel}>Durée max</Text>
                <Text style={styles.pretDetailValue}>
                  {pret.dureeMax} an{pret.dureeMax > 1 ? 's' : ''}
                </Text>
              </View>
            </View>
          </Card>
        ))}
      </View>

      {/* Subventions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Subventions disponibles</Text>
        {subventions.map((subvention, index) => (
          <Card key={index} style={styles.subventionCard}>
            <View style={styles.subventionHeader}>
              <View style={styles.subventionInfo}>
                <Text style={styles.subventionTitle}>{subvention.nom}</Text>
                <Text style={styles.subventionType}>{subvention.type}</Text>
              </View>
              <View
                style={[
                  styles.statutBadge,
                  {backgroundColor: getStatutColor(subvention.statut)},
                ]}>
                <Text style={styles.statutText}>
                  {getStatutText(subvention.statut)}
                </Text>
              </View>
            </View>
            <Text style={styles.subventionDescription}>
              {subvention.description}
            </Text>
            <View style={styles.subventionFooter}>
              <View>
                <Text style={styles.subventionMontant}>
                  Jusqu'à {formatCurrency(subvention.montantMax)}
                </Text>
                <Text style={styles.subventionDate}>
                  Limite : {formatDate(subvention.dateLimit)}
                </Text>
              </View>
              {subvention.statut === 'disponible' && (
                <TouchableOpacity
                  style={styles.demandeButton}
                  onPress={() => handleSubventionDemande(subvention)}>
                  <Text style={styles.demandeButtonText}>Demander</Text>
                </TouchableOpacity>
              )}
            </View>
          </Card>
        ))}
      </View>

      {/* Modal demande de prêt */}
      <Modal
        visible={showPretModal}
        animationType="slide"
        presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowPretModal(false)}>
              <Icon name="close" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Demande de prêt</Text>
            <View style={{width: 24}} />
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Type de prêt *</Text>
              <View style={styles.pretTypeSelector}>
                {prets.map((pret, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.pretTypeOption,
                      pretData.type === pret.type && styles.pretTypeOptionSelected,
                    ]}
                    onPress={() => setPretData({...pretData, type: pret.type})}>
                    <Text
                      style={[
                        styles.pretTypeOptionText,
                        pretData.type === pret.type && styles.pretTypeOptionTextSelected,
                      ]}>
                      {pret.type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Montant souhaité (€) *</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: 50000"
                value={pretData.montant}
                onChangeText={(text) => setPretData({...pretData, montant: text})}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Durée souhaitée (années) *</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: 5"
                value={pretData.duree}
                onChangeText={(text) => setPretData({...pretData, duree: text})}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Objet du financement</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Décrivez l'objet de votre demande..."
                value={pretData.objet}
                onChangeText={(text) => setPretData({...pretData, objet: text})}
                multiline
                numberOfLines={4}
              />
            </View>

            <Button
              title="Envoyer la demande"
              onPress={handlePretDemande}
              style={styles.submitButton}
            />
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    margin: 16,
    marginBottom: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2E7D32',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 4,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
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
  serviceTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 12,
    marginBottom: 4,
    textAlign: 'center',
  },
  serviceDescription: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16,
  },
  pretCard: {
    marginBottom: 12,
  },
  pretTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  pretDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  pretDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pretDetailItem: {
    alignItems: 'center',
    flex: 1,
  },
  pretDetailLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
    textAlign: 'center',
  },
  pretDetailValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'center',
  },
  subventionCard: {
    marginBottom: 12,
  },
  subventionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  subventionInfo: {
    flex: 1,
    marginRight: 12,
  },
  subventionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subventionType: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '600',
  },
  statutBadge: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statutText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  subventionDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  subventionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  subventionMontant: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 4,
  },
  subventionDate: {
    fontSize: 12,
    color: '#666',
  },
  demandeButton: {
    backgroundColor: '#2E7D32',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  demandeButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  pretTypeSelector: {
    marginTop: 8,
  },
  pretTypeOption: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    marginBottom: 8,
    backgroundColor: '#f9f9f9',
  },
  pretTypeOptionSelected: {
    borderColor: '#2E7D32',
    backgroundColor: '#E8F5E8',
  },
  pretTypeOptionText: {
    fontSize: 16,
    color: '#333',
  },
  pretTypeOptionTextSelected: {
    color: '#2E7D32',
    fontWeight: '600',
  },
  submitButton: {
    marginTop: 20,
  },
});

export default ServicesScreen;