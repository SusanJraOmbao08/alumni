import { StyleSheet, Text, View } from 'react-native';

const Navbar = () => {
  return (
    <View style={styles.navbar}>
      <Text style={styles.title}>Alumni Management System</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: '#C8102E', // red (30%)
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  title: {
    fontFamily: 'FairDisplay',
    fontSize: 22,
    color: '#FFFFFF',
  },
});

export default Navbar;
