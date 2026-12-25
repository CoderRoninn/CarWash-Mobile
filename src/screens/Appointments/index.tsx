import { useTranslation } from 'react-i18next';
import TabPlaceholder from '../../components/primitives/TabPlaceholder';

const Appointments = () => {
  const { t } = useTranslation();

  return <TabPlaceholder title={t('tabs.appointments')} />;
};

export default Appointments;
