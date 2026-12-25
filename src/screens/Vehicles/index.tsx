import { useTranslation } from 'react-i18next';
import TabPlaceholder from '../../components/primitives/TabPlaceholder';

const Vehicles = () => {
  const { t } = useTranslation();

  return <TabPlaceholder title={t('tabs.vehicles')} />;
};

export default Vehicles;
