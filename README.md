# Christoffel's Menu Manager

**Module:** Mobile App Scripting (MAST5112) – POE
**Student:** Noluthando Nkosingiphile Pewa (ST10513456)
**Lecturer:** Fakazi Ngema

A React Native (Expo, TypeScript) mobile app that lets the chef at Christoffel's restaurant manage the menu digitally instead of on paper.

## Part 1 – Planning
Planning and design work for the app, including:
- Scenario analysis (users, purpose, data stored, functions, usability requirements)
- Figma wireframes for the menu list, add, details, edit and statistics screens
- Application flow diagram
- React Native component plan and design reflection

## Part 2 – Working App (this repository)
The first working version, which covers adding and viewing menu items.

### Features
- **Add menu items** with dish name, description, course (Starter, Main Course or Dessert) and price
- **View all menu items** in a scrolling list showing name, course, description and price
- **Automatic updates**: the list refreshes as soon as an item is added
- **Validation** for all required fields, plus a check that the price is a valid number above 0
- **Error messages** shown under each field and in a banner at the top of the form
- **Success confirmation** shown on the menu screen after saving
- **Empty state** message when no items have been added yet
- Consistent layout, header and buttons across both screens

Editing, deleting, searching, filtering and statistics are planned for the final POE.

### Components used
`Text`, `TextInput`, `Picker`, `TouchableOpacity`, `FlatList`, `ScrollView`, `SafeAreaView`, and React Navigation (native stack) for moving between screens.

## Running the app
```bash
npm install
npx expo install @react-native-picker/picker
npx expo start
```
Then open it in Expo Go on a phone, or press `a` for an Android emulator or `i` for an iOS simulator.

## Project structure
```
App.tsx   – navigation, shared menu state, Home screen and Add Menu Item screen
```

## Demo video
YouTube (Unlisted): _add link here_

ReadMe for part 3
# Christoffel's Menu Manager

## 1. Project Description

Christoffel's Menu Manager is a mobile application developed using React Native, Expo and TypeScript. The application is designed to help a restaurant chef manage menu items in an organised and user-friendly way.

The application allows the chef to add new dishes, update existing dishes, delete menu items, search for dishes and filter them according to their course. It also displays menu statistics to make it easier to manage the restaurant menu.

## 2. Features and Functionality

### 2.1 Add Menu Items
- Add a new dish to the menu.
- Enter the dish name and description.
- Select a course: Starter, Main Course or Dessert.
- Enter the price of the dish.
- Display the new item immediately after saving.

### 2.2 Edit Menu Items
- Select an existing menu item.
- Update the dish name, description, course or price.
- Save the changes.
- Display the updated information on the menu.

### 2.3 Delete Menu Items
- Delete menu items that are no longer required.
- Display a confirmation message before deleting an item.
- Update the menu immediately after deletion.

### 2.4 Search and Filter
- Search for menu items using the dish name.
- Filter items according to their course.
- View all courses by selecting the All Courses option.
- Clear the search and filter to display the complete menu again.

### 2.5 Menu Statistics
The application displays:
- The total number of menu items.
- The average price of all menu items.
- The number of Starter items.
- The number of Main Course items.
- The number of Dessert items.

### 2.6 Form Validation
The application checks that:
- The dish name is entered.
- A description is provided.
- A course is selected.
- A valid price is entered.
- The price is greater than zero.

Error messages are displayed when information is missing or incorrect.

## 3. Technologies Used

The following technologies and tools were used to develop the application:

- **React Native:** Used to develop the mobile application.
- **Expo:** Used to run and test the application.
- **TypeScript:** Used to organise the code and define data types.
- **JavaScript:** Used for application logic and functionality.
- **React Hooks:** `useState` is used to manage changing application data, while `useMemo` is used to calculate filtered menu results.
- **React Navigation:** Used to navigate between the Home screen and Menu Item Form screen.
- **React Native Picker:** Used to select menu courses.
- **StyleSheet:** Used to style the application.

React Native documentation was used as a reference for components such as `TextInput`, `FlatList` and `Alert` (React Native, n.d.).

## 4. Installation and Setup

Follow these steps to run the application:

1. Clone or download the project from GitHub.
2. Open the project folder in Visual Studio Code.
3. Open the terminal.
4. Install the project dependencies by running:

```bash
npm install
```

5. If the required dependencies are not already installed, run:

```bash
npm install @react-navigation/native @react-navigation/native-stack
```

6. Install the Expo-compatible native dependencies:

```bash
npx expo install react-native-screens react-native-safe-area-context expo-status-bar @react-native-picker/picker
```

7. Start the application:

```bash
npx expo start
```

8. Use an available emulator or compatible device to test the application.

## 5. How to Use the Application

1. Open the application to access the Menu Dashboard.
2. Select **Add Menu Item** to create a new dish.
3. Complete the form and select the appropriate course.
4. Enter the price and select **Save Menu Item**.
5. Select **Edit** next to a dish to update its information.
6. Select **Delete** to remove a dish after confirming the action.
7. Use the search field to find a specific dish.
8. Use the course filter to display items from a selected category.
9. View the statistics section to see the menu totals and average price.

## 6. Changes Made and Changelog

### Updated Application – Part 3

The following improvements and changes were made to the application:

- Added functionality to create new menu items.
- Added the ability to edit and update existing menu items.
- Added the ability to delete menu items with a confirmation message.
- Added a search function to find menu items by name.
- Added a course filter for Starters, Main Courses and Desserts.
- Added a clear search and filter option.
- Added a menu statistics section displaying the total number of items and average price.
- Added a count of menu items in each course.
- Added form validation to prevent incomplete or invalid information from being saved.
- Added success and error messages to provide feedback to the user.
- Improved the application's layout, colours, spacing and overall appearance.
- Improved navigation between the Home screen and the Menu Item Form screen.
- Updated the styling to make the application easier to use.

## 7. Testing

The following functions should be tested before submitting the application:

- Adding a new menu item.
- Editing an existing menu item.
- Deleting a menu item.
- Searching for a dish by name.
- Filtering menu items by course.
- Clearing the search and filter.
- Checking whether the menu statistics update correctly.
- Attempting to save an incomplete form.
- Entering an invalid or zero price.
- Checking that success and error messages display correctly.

## 8. Application Limitations

The current application stores menu items using React state. This means that menu information is updated while the application is running, but it is not permanently saved.

When the application is completely closed or restarted, the menu items return to their initial empty state.

A future improvement would be to introduce a database or local storage so that menu information can be saved and retrieved when the application is reopened.

## 9. References

Codynn (2026) *React Native for Beginners | Building a CRUD App* [Video]. YouTube. Available at: https://www.youtube.com/watch?v=_S8EIJPOiI4 (Accessed: 17 November 2026).

React Native (n.d.) *Alert*. Available at: https://reactnative.dev/docs/alert (Accessed: 17 November 2026).

React Native (n.d.) *FlatList*. Available at: https://reactnative.dev/docs/flatlist (Accessed: 17 November 2026).

React Native (n.d.) *Handling Text Input*. Available at: https://reactnative.dev/docs/handling-text-input (Accessed: 17 November 2026).

React Native (n.d.) *React Fundamentals*. Available at: https://reactnative.dev/docs/intro-react (Accessed: 17 November 2026).

## 10. Project Information

**Project Name:** Christoffel's Menu Manager

**Development Framework:** React Native

**Development Environment:** Expo and Visual Studio Code

**Programming Language:** TypeScript

**Project Version:** Updated Application – Part 3

**Developer:** [Insert your name]

**GitHub Repository:** [Insert your public GitHub repository link]

**YouTube Demonstration:** [Insert your application demonstration video link]