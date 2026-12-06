import { useContext } from 'react';
import { Appbar } from 'react-native-paper';
import { colors } from '../theme';
import { RecipeContext } from '../contexts/RecipeContext';

export default function ModeBar() {
  const { switchMode, mode } = useContext(RecipeContext);

  return (
    <Appbar style={{ backgroundColor: colors.card, justifyContent: 'space-around' }}>
      <Appbar.Action
        color={mode === 'view' ? 'green' : colors.textMuted}
        icon="view-list"
        onPress={() => switchMode('view')}
      />
      <Appbar.Action
        color={mode === 'edit' ? '#5B8DEF' : colors.textMuted}
        icon="pencil"
        onPress={() => switchMode('edit')}
      />
      <Appbar.Action
        color={mode === 'delete' ? 'red' : colors.textMuted}
        icon="delete"
        onPress={() => switchMode('delete')}
      />
    </Appbar>
  );
}
