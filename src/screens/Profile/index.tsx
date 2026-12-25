import { useTranslation } from 'react-i18next';
import TabPlaceholder from '../../components/primitives/TabPlaceholder';

const Profile = () => {
  const { t } = useTranslation();

  return <TabPlaceholder title={t('tabs.profile')} />;
};

export default Profile;
