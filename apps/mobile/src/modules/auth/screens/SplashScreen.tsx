import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { colors } from '../../../core/theme/colors';

export function SplashScreen() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Safe Accross</Text>
      <ActivityIndicator color={colors.green} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
    backgroundColor: colors.ink,
  },
  title: {
    color: colors.white,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0,
  },
});

