import { Appbar } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { colors } from '../theme';

function icon(name) {
  return ({ size, color }) => (
    <MaterialCommunityIcons name={name} size={size} color={color} />
  );
}

export default function TopBar({ title, onBack, onAdd }) {
  return (
    <Appbar.Header style={{ backgroundColor: colors.card }}>
      {onBack ? (
        <Appbar.Action
          icon={icon('arrow-left')}
          onPress={onBack}
          color={colors.text}
        />
      ) : (
        <Appbar.Action icon={icon('chef-hat')} color={colors.text} />
      )}
      <Appbar.Content title={title} titleStyle={{ color: colors.text }} />
      <Appbar.Action icon={icon('magnify')} color={colors.text} onPress={() => {}} />
      <Appbar.Action icon={icon('plus')} color={colors.text} onPress={onAdd} />
    </Appbar.Header>
  );
}
