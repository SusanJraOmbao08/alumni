import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const alumniPages = [
  { label: 'Dashboard', icon: 'home-outline', route: '/alumni/dashboard/alumniDashboard' },
  { label: 'Employment Survey', icon: 'document-text-outline', route: '/alumni/survey/employmentSurvey' },
  { label: 'Survey History', icon: 'time-outline', route: '/alumni/survey/surveyHistory' },
  { label: 'Job Listings', icon: 'briefcase-outline', route: '/alumni/jobApplication/jobListings' },
  { label: 'View Profile', icon: 'person-outline', route: '/alumni/profile/viewProfile' },
  { label: 'Logout', icon: 'log-out-outline', route: '/login/logout' },
];

const registrarPages = [
  { label: 'Dashboard', icon: 'home-outline', route: '/registrar/dashboard/registrarDashboard' },
  { label: 'Alumni Management', icon: 'people-outline', route: '/registrar/alumniManagement/viewAlumniList' },
  { label: 'User Verification', icon: 'checkmark-done-outline', route: '/registrar/userVerification/verifyUsers' },
  { label: 'Announcements', icon: 'megaphone-outline', route: '/registrar/announcements/manageAnnouncements' },
  { label: 'Logout', icon: 'log-out-outline', route: '/login/logout' },
];

const jobPlacementPages = [
  { label: 'Dashboard', icon: 'home-outline', route: '/jobPlacement/dashboard/placementDashboard' },
  { label: 'Manage Jobs', icon: 'create-outline', route: '/jobPlacement/jobPostings/manageJobs' },
  { label: 'Reports', icon: 'download-outline', route: '/jobPlacement/reports/downloadReports' },
  { label: 'Logout', icon: 'log-out-outline', route: '/login/logout' },
];

const alumniAssociationPages = [
  { label: 'Dashboard', icon: 'home-outline', route: '/alumniAssociation/dashboard/associationDashboard' },
  { label: 'Manage Events', icon: 'calendar-outline', route: '/alumniAssociation/eventManagement/manageEvents' },
  { label: 'Post Announcement', icon: 'megaphone-outline', route: '/alumniAssociation/announcements/postAnnouncement' },
  { label: 'Logout', icon: 'log-out-outline', route: '/login/logout' },
];

export default function Sidebar({ collapsed, toggleCollapse, role }) {
  const router = useRouter();

  let pages = [];
  switch (role) {
    case 'alumni':
      pages = alumniPages;
      break;
    case 'registrar':
      pages = registrarPages;
      break;
    case 'jobPlacementOfficer':
      pages = jobPlacementPages;
      break;
    case 'association':
      pages = alumniAssociationPages;
      break;
    default:
      pages = [];
  }

  return (
    <View style={[styles.sidebar, collapsed ? styles.collapsed : styles.expanded]}>
      {/* Toggle button */}
      <TouchableOpacity onPress={toggleCollapse} style={styles.toggleContainer}>
        <Ionicons
          name={collapsed ? 'chevron-forward-circle' : 'chevron-back-circle'}
          size={28}
          color="#FFFFFF"
        />
      </TouchableOpacity>

      {pages.map((item) => (
        <TouchableOpacity
          key={item.route}
          style={styles.link}
          onPress={() => router.push(item.route)}
        >
          <Ionicons name={item.icon} size={22} color="#FFFFFF" />
          {!collapsed && <Text style={styles.linkText}>{item.label}</Text>}
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    backgroundColor: '#C8102E',
    paddingTop: 40,
    height: '100%',
    position: 'absolute',
    left: 0,
    top: 0,
    zIndex: 10,
  },
  expanded: {
    width: 240,
    paddingHorizontal: 16,
  },
  collapsed: {
    width: 70,
    alignItems: 'center',
    paddingHorizontal: 0,
  },
  toggleContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
    gap: 10,
    paddingLeft: 10,
  },
  linkText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontFamily: 'FairDisplay',
  },
});
