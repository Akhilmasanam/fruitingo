# fruitingo

A complete production-ready Fruit Business Website for fruitingo, built with Angular 17+ standalone components.

## Features

- **Fresh Fruits**: Apple, Banana, Mango, Orange, Pineapple, Grapes
- **Fruit Salads**: Classic Fruit Salad, Tropical Fruit Mix, Premium Dry Fruit Salad
- **Fruit Juices**: Orange Juice, Mango Juice, Mixed Fruit Juice
- **Shopping Cart**: Add to cart, remove, view total, persistent storage
- **Admin Dashboard**: Add products, update prices, delete products, view orders
- **Contact Form**: Reactive forms for placing orders
- **Responsive Design**: Mobile-first design with CSS Grid and Flexbox
- **Smooth Animations**: Hover effects and transitions
- **JSON Database**: Products stored in JSON file with Indian Rupee pricing
- **Indian Currency**: All prices displayed in ₹ (Indian Rupees)
- **Placeholder Images**: Fruit emoji-based images for great browser display
- **Dark Mode Toggle**: Coming soon
- **Image Carousel**: For offers (placeholder)

## Tech Stack

- Angular 17+ with standalone components
- Reactive Forms
- RxJS for state management
- HttpClient for JSON data loading
- LocalStorage for cart persistence
- JSON file-based product database
- Indian Rupee (₹) currency formatting
- CSS Grid and Flexbox
- Responsive design

## Development

### Prerequisites

- Node.js 18+
- Angular CLI 17+

### Installation

1. Clone the repository
2. Run `npm install`
3. Run `ng serve` for development server
4. Navigate to `http://localhost:4200/`

### Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

### Architecture

- **Services**: CartService, ApiService for data management
- **Models**: Product and Order interfaces
- **Components**: Modular standalone components
- **Routing**: Lazy-loaded routes for cart and admin

## API Integration

The application uses a JSON file-based database for products located at `src/assets/products.json`. The ApiService loads products via HttpClient.

For backend integration, update the ApiService to point to your API endpoints. The HttpClient is already configured in `app.config.ts`.

## Data Structure

Products are stored in JSON format with the following structure:
```json
{
  "id": 1,
  "name": "Apple",
  "price": 150,
  "image": "https://via.placeholder.com/300x200?text=🍎",
  "category": "Fruits",
  "description": "Fresh red apple"
}
```

All prices are in Indian Rupees (₹).

## Contributing

1. Use standalone components
2. Follow Angular best practices
3. Ensure responsive design
4. Add tests for new features

## License

This project is licensed under the MIT License.

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
