# AP2 Protocol - Interactive Visualization

> An interactive visualization of the **Agent Payments Protocol (AP2)**, demonstrating how AI agents can securely conduct transactions with human oversight and cryptographic trust.

[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 🎯 About

This project provides an **interactive demonstration** of the AP2 (Agent Payments Protocol) specification, showing:

- **26-step transaction flow** from user intent to payment completion
- **Real-time data visualization** of information exchanged between actors
- **Network graph representation** of the 6 key actors:
  - 👤 User
  - 🤖 Shopping Agent
  - 🛡️ Credentials Provider
  - 🏪 Merchant Agent
  - 💳 Payment Processor
  - 🏦 Network / Issuer

- **Verifiable Digital Credentials (VDCs)**:
  - IntentMandate
  - CartMandate
  - PaymentMandate

## ✨ Features

### 🎮 Interactive Network Graph
- Visual representation of actors as nodes with animated connections
- Real-time flow of data between actors
- Pulse effects on active nodes
- Animated data packets traveling between nodes

### 📊 Live Example
Demonstrates a concrete use case:
> "I want a flight ticket to New York for less than 600 euros"

### 🔍 Data Flow Visualization
- JSON payloads displayed at each step
- Toggle to show/hide technical data
- Color-coded VDCs (IntentMandate, CartMandate, PaymentMandate)

### 📈 Progress Tracking
- Step counter (X/26)
- Animated progress bar
- Auto-play mode with 2-second intervals

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/ap2-trusted-graph.git
cd ap2-trusted-graph

# Install dependencies
npm install
```

### Development

```bash
# Start dev server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

## 📦 Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18.3** | UI Framework |
| **Vite 6.0** | Build Tool & Dev Server |
| **Tailwind CSS v4** | Utility-first Styling |
| **Lucide React** | Icon Library |
| **shadcn/ui** | UI Components |
| **class-variance-authority** | Component Variants |

## 🏗️ Project Structure

```
ap2-trusted-graph/
├── src/
│   ├── components/
│   │   └── ui/              # Reusable UI components
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       └── badge.jsx
│   ├── lib/
│   │   └── utils.js         # Utility functions
│   └── main.jsx             # React entry point
├── App.jsx                  # Main application component
├── App.css                  # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies & scripts
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🎨 Key Components

### SimulationPage
Interactive transaction simulation with merchant creation, discovery, and ranking.

### HowItWorksPage
**26-step workflow visualization** with:
- Network graph of 6 actors
- Real-time data flow
- VDC tracking
- Progress indicators

## 📖 AP2 Protocol Reference

This visualization is based on the official [AP2 Protocol Specification](https://ap2-protocol.org/specification/).

### Transaction Phases

1. **Setup (Steps 1-5)**: User intent → Payment methods
2. **Cart Creation (Steps 6-8)**: IntentMandate → Signed CartMandate
3. **User Approval (Steps 9-14)**: Payment selection → Tokenization
4. **Mandate Creation (Steps 15-18)**: PaymentMandate + Attestation
5. **Payment Flow (Steps 19-24)**: Authorization with Network/Issuer
6. **Completion (Steps 25-26)**: Order fulfillment

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines
1. Follow the existing code style
2. Use semantic commit messages
3. Update documentation as needed
4. Test your changes locally

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- [AP2 Protocol Official Site](https://ap2-protocol.org/)
- [AP2 Specification](https://ap2-protocol.org/specification/)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://reactjs.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)

## 🙏 Acknowledgments

Built to demonstrate the **Agent Payments Protocol (AP2)** specification for secure AI-driven commerce.

---

**Made with ❤️ for the future of AI commerce**
