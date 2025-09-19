# Packing List App

A modern, modular packing list application built with React, TypeScript, and Tailwind CSS. Create organized packing lists for your trips with customizable categories, templates, and flexible sorting options.

## Features

### 🎒 Modular Packing Categories
- **Predefined Categories**: Clothing, Essentials, Electronics, Food, Hiking, Snow, Hygiene, Safety, Entertainment, Documents
- **Custom Categories**: Add your own categories as needed
- **Visual Organization**: Each category has an icon and color for easy identification

### 📅 Trip Management
- **Date-based Trips**: Set start and end dates for your trips
- **Trip Templates**: Create reusable templates with pre-selected categories
- **Trip History**: View and manage all your past and upcoming trips
- **Duplicate Trips**: Easily copy existing trips for similar adventures

### 📋 Smart Item Management
- **Checklist Functionality**: Check off items as you pack them
- **Quantity Tracking**: Specify quantities for items (e.g., "3 t-shirts")
- **Notes**: Add notes to items for additional context
- **Day Assignment**: Assign items to specific days of your trip

### 🔄 Flexible Sorting
- **Category View**: Organize items by packing categories
- **Day View**: Organize items by trip days with category tags
- **Toggle Between Views**: Switch between sorting modes easily

### 💾 Data Persistence
- **Local Storage**: All data is saved locally in your browser
- **No Server Required**: Works completely offline
- **Future-Ready**: Built with syncing capabilities in mind for future mobile app integration

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd packing-list-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

### Creating Your First Trip

1. Click "New Trip" in the header
2. Enter your trip name and dates
3. Select the categories you need for your trip
4. Click "Create Trip"

### Using Templates

1. Click "Templates" in the header
2. Create a new template by selecting categories
3. When creating a trip, choose "Use a template" to apply your template

### Managing Items

- **Add Items**: Click "Add Item" or the "+" button in any category
- **Check Items**: Click the checkbox next to any item to mark it as packed
- **Edit Items**: Items can be assigned to specific days and have quantities/notes
- **Delete Items**: Use the trash icon to remove items

### Sorting Options

- **Category View**: See all items organized by packing categories
- **Day View**: See items organized by trip days with category tags
- Toggle between views using the "Sort by" button

## Project Structure

```
src/
├── components/          # React components
│   ├── TripList.tsx    # Main trip listing view
│   ├── TripDetail.tsx  # Individual trip view
│   ├── PackingCategory.tsx # Category component
│   ├── CreateTripModal.tsx # Trip creation modal
│   ├── AddItemModal.tsx # Item creation modal
│   ├── AddCategoryModal.tsx # Category addition modal
│   └── TemplateManager.tsx # Template management
├── hooks/              # Custom React hooks
│   ├── useAppState.ts  # Main application state management
│   └── useLocalStorage.ts # Local storage hook
├── types/              # TypeScript type definitions
│   └── index.ts        # All type definitions
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## Technology Stack

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast build tool and development server
- **Lucide React**: Beautiful icon library
- **date-fns**: Date manipulation library
- **uuid**: Unique identifier generation

## Future Enhancements

### Mobile App Integration
The app is designed with future mobile app integration in mind:
- Data models are structured for easy API integration
- Local storage can be replaced with cloud storage
- UI components are mobile-responsive

### Planned Features
- **Cloud Sync**: Sync data across devices
- **Collaborative Lists**: Share trips with travel companions
- **Weather Integration**: Suggest items based on weather forecasts
- **Packing Suggestions**: AI-powered packing recommendations
- **Photo Attachments**: Add photos to items
- **Export Options**: Export lists to PDF or other formats

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.
