![Grand V1 Preview](./social-preview.jpeg)

# Grand V1 – AI-Assisted 3D Virtual World Experiment

Grand V1 is an experimental full-stack project I created to explore how far AI-assisted development could be used to build a working 3D web application.

> This project is an early proof of concept created for experimentation and learning. It is not intended to be a production-ready virtual-world platform.

---

## About the Project

I built Grand V1 while experimenting with an extended AI coding limit.

The main goal was not to build a complete metaverse platform. I wanted to test how effectively an AI coding assistant could help turn a larger idea into a working application.

The idea was to create a browser-based 3D world where cities, buildings, and products are controlled through backend data instead of being permanently hardcoded into the frontend.

The project helped me explore:

- AI-assisted development
- Rapid prototyping
- Three.js-based 3D rendering
- Connecting a 3D frontend with backend APIs
- Managing world content through an admin interface
- Rendering MongoDB data inside a virtual environment
- Debugging and improving AI-generated code

AI assisted with parts of the implementation, but I was still responsible for understanding the generated code, connecting the different parts, fixing issues, testing the application, and deploying it.

---

## What the Project Does

Grand V1 allows users to explore a simple 3D mall-like environment directly in the browser.

The content of the world is managed from the backend. Cities, buildings, and products can be stored in MongoDB and then rendered dynamically in the 3D environment.

The basic flow is:

1. An admin creates cities, buildings, and products
2. The data is stored in MongoDB
3. The frontend requests the data through backend APIs
4. Three.js converts that data into a 3D environment
5. Users can explore the generated world in their browser

---

## Main Features

- Browser-based 3D environment
- Dynamic city rendering
- Data-driven buildings
- Products displayed inside virtual buildings
- Backend-managed world content
- Admin interface for managing content
- MongoDB data storage
- API-based frontend and backend communication
- Interactive exploration using Three.js
- Live deployment through Vercel

---

## Data-Driven World

The main experiment behind Grand V1 was creating a world that could change based on backend data.

Instead of manually creating every city and building directly inside the Three.js code, the application retrieves information from the backend.

```text
Admin creates content
        ↓
Data is stored in MongoDB
        ↓
Backend exposes the data through APIs
        ↓
Next.js retrieves the world data
        ↓
Three.js renders the 3D environment
```

This means the world structure can be changed by updating the stored data rather than rewriting the complete 3D scene.

---

## Tech Stack

| Area | Technology |
|---|---|
| Frontend | Next.js and React |
| 3D Rendering | Three.js |
| Styling | Tailwind CSS |
| Backend | Node.js and Express.js |
| Database | MongoDB |
| Deployment | Vercel |
| Development Approach | AI-assisted rapid prototyping |

---

## Project Structure

The project is separated into frontend, 3D, administrative, service, and backend-related areas.

```text
Grand-V1/
├── app/
│   ├── admin/          # Admin management pages
│   ├── cities/         # City-related pages
│   ├── buildings/      # Building-related pages
│   ├── products/       # Product-related pages
│   └── components/
│       ├── three/      # Three.js scenes and 3D components
│       └── ui/         # Reusable interface components
├── lib/                # Helpers and configuration
├── services/           # API communication
├── server/             # Backend-related code, when separated
└── README.md
```

The exact structure may change as the project is reorganized or improved.

---

## Why I Built It

This project was mainly an experiment.

I wanted to understand:

- How much of a larger application could be developed with AI assistance
- Whether AI-generated code could handle full-stack and 3D requirements together
- How well AI could work with tools such as Next.js, Three.js, Express, and MongoDB
- Which parts still required manual debugging and architectural decisions
- How quickly a complex idea could be converted into a working prototype

The project showed me that AI can speed up prototyping, but generated code still needs to be reviewed, understood, tested, connected, and corrected by the developer.

---

## What I Learned

While working on Grand V1, I gained experience with:

- Three.js scenes and browser-based 3D rendering
- Next.js routing and component structure
- Fetching backend data into a 3D application
- Creating data-driven environments
- Managing cities, buildings, and products in MongoDB
- Connecting Express APIs with a Next.js frontend
- Admin-managed content flows
- Debugging AI-generated code
- Identifying unnecessary or incorrect generated code
- Deploying an experimental full-stack application

The most useful lesson was understanding that AI-assisted coding is not only about generating code. The developer still needs to understand the system, make decisions, test the result, and solve integration problems.

---

## Current Limitations

Grand V1 is an early working model and has several limitations:

- The architecture was created mainly for rapid experimentation
- The 3D world is visually and functionally limited
- Performance has not been fully optimized
- Mobile support is limited
- There is no multiplayer system
- There are no user avatars
- Authentication and roles are incomplete or limited
- Real-time communication is not implemented
- Some code may need refactoring
- The application has not been prepared for large-scale production use

These limitations are expected because the project was created as a proof of concept rather than a finished commercial product.

---

## Possible Improvements

- Refactor and simplify AI-generated code
- Improve 3D performance
- Add mobile controls
- Add user authentication and roles
- Introduce customizable avatars
- Add multiplayer movement
- Add text and voice communication
- Improve world navigation
- Add a minimap
- Improve lighting and environment design
- Add loading and error states
- Expand automated testing
- Improve backend validation and security
- Add performance monitoring

These are possible directions rather than confirmed development plans.

---

## Repository Purpose

This repository is shared to document an experiment in AI-assisted development.

It demonstrates how I used AI as a development tool to create and connect a Next.js frontend, Three.js environment, Express backend, and MongoDB database.

The project should be viewed as a working technical experiment and learning project—not as a finished production platform.

---

> Built to explore the possibilities and limits of AI-assisted full-stack and 3D web development.
