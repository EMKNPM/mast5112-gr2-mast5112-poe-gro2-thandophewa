import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { StyleSheet,Text,View,TextInput, FlatList,TouchableOpacity,ScrollView,Alert,KeyboardAvoidingView, Platform, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Picker } from '@react-native-picker/picker';

type Course = 'Starter' | 'Main Course' | 'Dessert';

type MenuItem = {id: string;name: string;description: string;course: Course;price: number;};

const COURSES: Course[] = ['Starter', 'Main Course', 'Dessert'];


const COLORS = {
  dark: '#222222',
  white: '#FFFFFF',
  background: '#F5F5F5',
  border: '#CFCFCF',
  text: '#1A1A1A',
  muted: '#6B6B6B',
  error: '#C62828',
  errorBg: '#FDECEA',
};

const Stack = createNativeStackNavigator();


export default function App() {
  
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [successMessage, setSuccessMessage] = useState('');

  const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
    // Adding to state automatically re-renders the FlatList on the home screen.
    setMenuItems((current) => [
      ...current,
      { ...item, id: Date.now().toString() },
    ]);

    // Confirmation shown on the home screen, hidden again after 4 seconds.
    setSuccessMessage(`"${item.name}" was added to the menu.`);
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.dark },
          headerTintColor: COLORS.white,
          headerTitleStyle: { fontWeight: 'bold' },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen
          name="Home"
          options={{ title: "Christoffel's Menu Manager" }}
        >
          {(props) => (
            <HomeScreen
              {...props}
              menuItems={menuItems}
              successMessage={successMessage}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="AddMenuItem" options={{ title: 'Add Menu Item' }}>
          {(props) => <AddMenuItemScreen {...props} onAdd={addMenuItem} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}


function HomeScreen({navigation,menuItems,successMessage,}: {
  navigation: any;
  menuItems: MenuItem[];
  successMessage: string;
}) {

  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('All');
  const filteredItems = useMemo(() => {
  return menuItems.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase()) &&
    (courseFilter === 'All' || item.course === courseFilter)
  );
  const average = menuItems.length
  ? menuItems.reduce((sum, item) => sum + item.price, 0) / menuItems.length
  : 0;

const totalItems = menuItems.length;

const starterCount = menuItems.filter(
  (item) => item.course === 'Starter'
).length;

const mainCourseCount = menuItems.filter(
  (item) => item.course === 'Main Course'
).length;

const dessertCount = menuItems.filter(
  (item) => item.course === 'Dessert'
).length;
}, [menuItems, search, courseFilter]);
  const renderItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.menuRow}>
      <View style={styles.menuRowLeft}>
        <Text style={styles.menuName}>
          {item.name}
        </Text>
        <Text style={styles.menuCourse}>{item.course}</Text>
        {item.description !== '' && (
          <Text style={styles.menuDescription} numberOfLines={2}>
            {item.description}
          </Text>
        )}
      </View>
      <Text style={styles.menuPrice}>R{item.price.toFixed(2)}</Text>
    </View>
    
  );
  const totalItems = menuItems.length;

const average = menuItems.length > 0
  ? menuItems.reduce((sum, item) => sum + item.price, 0) / menuItems.length
  : 0;

const starterCount = menuItems.filter(
  (item) => item.course === 'Starter'
).length;

const mainCourseCount = menuItems.filter(
  (item) => item.course === 'Main Course'
).length;

const dessertCount = menuItems.filter(
  (item) => item.course === 'Dessert'
).length;

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      {successMessage !== '' && (
        <View style={styles.successBanner}>
          <Text style={styles.successBannerText}>✓ {successMessage}</Text>
        </View>
      )}
      <TextInput
  placeholder="Search by dish name..."
  value={search}
  onChangeText={setSearch}
  style={styles.input}
/>

<Picker
  selectedValue={courseFilter}
  onValueChange={setCourseFilter}
>
  <Picker.Item label="All Courses" value="All" />
  <Picker.Item label="Starter" value="Starter" />
  <Picker.Item label="Main Course" value="Main Course" />
  <Picker.Item label="Dessert" value="Dessert" />
</Picker>

<TouchableOpacity
  onPress={() => {
    setSearch('');
    setCourseFilter('All');
  }}
>
  <Text>Clear Search and Filter</Text>
</TouchableOpacity>

      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>Menu items</Text>
        <View style={styles.counter}>
          <Text style={styles.counterText}>{menuItems.length}</Text>
        </View>
      </View>

      <Text>Menu Statistics</Text>

<Text>
  Total Items: {totalItems}
</Text>
<Text>
  Average Price: R{average.toFixed(2)}
  </Text>
<Text>
  Starters: {starterCount}
  </Text>
<Text>
  Main Courses: {mainCourseCount}
  </Text>
<Text>
  Desserts: {dessertCount}
  </Text>

      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        style={styles.list}
        contentContainerStyle={
          menuItems.length === 0 ? styles.emptyContainer : styles.listContent
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No menu items yet</Text>
            <Text style={styles.emptyText}>
              Tap "Add Menu Item" below to add your first dish.
            </Text>
          </View>

          
        }
      />

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('AddMenuItem')}
        >
          <Text style={styles.primaryButtonText}>+ Add Menu Item</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>

    
  );
}


type Errors = {
  name?: string;
  description?: string;
  course?: string;
  price?: string;
};


function AddMenuItemScreen({
  navigation,
  onAdd,
}: {
  navigation: any;
  onAdd: (item: Omit<MenuItem, 'id'>) => void;
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<string>('');
  const [price, setPrice] = useState('');
  const [errors, setErrors] = useState<Errors>({});

  const validate = (): Errors => {
    const found: Errors = {};

    if (name.trim() === '') {
      found.name = 'Enter the dish name.';
    }
    if (description.trim() === '') {
      found.description = 'Enter a short description of the dish.';
    }
    if (course === '') {
      found.course = 'Select a course: Starter, Main Course or Dessert.';
    }
    if (price.trim() === '') {
      found.price = 'Enter the price.';
    } else if (!/^\d+([.,]\d{1,2})?$/.test(price.trim())) {
      found.price = 'Enter a valid price, e.g. 85 or 85.50.';
    } else if (parseFloat(price.replace(',', '.')) <= 0) {
      found.price = 'The price must be greater than R0.';
    }

    return found;
  };

  const clearForm = () => {
    setName('');
    setDescription('');
    setCourse('');
    setPrice('');
    setErrors({});
  };

  const handleSave = () => {
    const found = validate();
    setErrors(found);

    if (Object.keys(found).length > 0) {
      return; 
    }

    onAdd({
      name: name.trim(),
      description: description.trim(),
      course: course as Course,
      price: parseFloat(price.replace(',', '.')),
    });

    clearForm();
    navigation.goBack(); 
  };

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.formContent}
          keyboardShouldPersistTaps="handled"
        >
          {Object.keys(errors).length > 0 && (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>
                Please fix the highlighted fields before saving.
              </Text>
            </View>
          )}

          <Text style={styles.label}>Dish name</Text>
          <TextInput
            style={[styles.input, errors.name && styles.inputError]}
            placeholder="e.g. Chicken Alfredo"
            placeholderTextColor="#9A9A9A"
            value={name}
            onChangeText={setName}
          />
          {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[
              styles.input,
              styles.multiline,
              errors.description && styles.inputError,
            ]}
            placeholder="Enter a short description of the dish"
            placeholderTextColor="#9A9A9A"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
          {errors.description && (
            <Text style={styles.errorText}>{errors.description}</Text>
          )}

          <Text style={styles.label}>Course</Text>
          <View style={[styles.pickerWrapper, errors.course && styles.inputError]}>
            <Picker
              selectedValue={course}
              onValueChange={(value: string) => setCourse(value)}
              style={styles.picker}
              dropdownIconColor={COLORS.dark}
            >
              <Picker.Item label="Select course..." value="" color="#9A9A9A" />
              {COURSES.map((c) => (
                <Picker.Item key={c} label={c} value={c} color={COLORS.text} />
              ))}
            </Picker>
          </View>
          {errors.course && (
            <Text style={styles.errorText}>{errors.course}</Text>
          )}

          <Text style={styles.label}>Price (R)</Text>
          <TextInput
            style={[styles.input, errors.price && styles.inputError]}
            placeholder="e.g. 85.00"
            placeholderTextColor="#9A9A9A"
            value={price}
            onChangeText={setPrice}
            keyboardType="decimal-pad"
          />
          {errors.price && <Text style={styles.errorText}>{errors.price}</Text>}

          <TouchableOpacity
            style={[styles.primaryButton, { marginTop: 28 }]}
            activeOpacity={0.8}
            onPress={handleSave}
          >
            <Text style={styles.primaryButtonText}>Save Menu Item</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            activeOpacity={0.8}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.secondaryButtonText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // Home
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  counter: {
    minWidth: 36,
    height: 36,
    borderRadius: 18,
    paddingHorizontal: 8,
    backgroundColor: COLORS.dark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: 15,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: 16,
    marginBottom: 10,
  },
  menuRowLeft: {
    flex: 1,
    paddingRight: 12,
  },
  menuName: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  menuCourse: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 2,
  },
  menuDescription: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 6,
    lineHeight: 18,
  },
  menuPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  emptyBox: {
    alignItems: 'center',
    padding: 24,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.border,
    borderRadius: 8,
    backgroundColor: COLORS.white,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    padding: 20,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  // Buttons
  primaryButton: {
    backgroundColor: COLORS.dark,
    minHeight: 52,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
  },
  secondaryButton: {
    minHeight: 52,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryButtonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
  },

  // Form
  formContent: {
    padding: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 18,
    marginBottom: 8,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 15,
    color: COLORS.text,
    backgroundColor: COLORS.white,
  },
  multiline: {
    minHeight: 100,
    paddingTop: 12,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
  },
  picker: {
    color: COLORS.text,
  },
  inputError: {
    borderColor: COLORS.error,
    borderWidth: 2,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 13,
    marginTop: 6,
    fontWeight: '600',
  },
  errorBanner: {
    backgroundColor: COLORS.errorBg,
    borderWidth: 1,
    borderColor: COLORS.error,
    borderRadius: 8,
    padding: 12,
  },
  successBanner: {
    backgroundColor: '#E8F5E9',
    borderWidth: 1,
    borderColor: '#2E7D32',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 20,
    marginTop: 16,
  },
  successBannerText: {
    color: '#2E7D32',
    fontWeight: '700',
    fontSize: 14,
  },
  errorBannerText: {
    color: COLORS.error,
    fontWeight: '700',
    fontSize: 14,
  },
});
