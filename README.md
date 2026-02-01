# 🚀 IIC-CU Web Application

Next.js (Frontend) + Spring Boot (Backend)

A full-stack modern web application built using **Next.js (App Router)** for the frontend and **Spring Boot** for the backend REST API.

---

## 📌 Tech Stack

### 🖥 Frontend

* Next.js 14+ (App Router)
* React 18
* HeroUI
* Tailwind CSS
* Framer Motion
* GSAP
* Yarn

### ⚙ Backend

* Spring Boot 3+
* Spring Web
* Spring Data JPA
* Spring Security
* JWT Authentication
* Hibernate
* MySQL / PostgreSQL
* Lombok
* ModelMapper
* Maven

---

## 📁 Project Structure

```
project-root/
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.js
│   │   │   ├── page.js
│   │   │   └── globals.css
│   │   ├── components/
│   │   └── api/
│   ├── public/
│   ├── package.json
│   ├── yarn.lock
│   └── README.md
│
├── backend/
│   ├── src/main/java
│   ├── src/main/resources
│   ├── pom.xml
│   └── application.yml
│
└── README.md
```

---

## ⚙ System Requirements

* Node.js 18+
* Yarn
* Java 17+
* Maven
* MySQL / PostgreSQL

Check versions:

```
node -v
yarn -v
java -version
mvn -v
```

---

## 🚀 Frontend Setup (Next.js)

Create project:

```
yarn create next-app iic-cu
cd iic-cu
```

Recommended options:

* TypeScript → No
* ESLint → Yes
* Tailwind CSS → Yes
* src directory → Yes
* App Router → Yes
* Import alias → No

---

## ▶ Run Frontend

```
yarn dev
```

Visit:

```
http://localhost:3000
```

---

## 🎨 UI & Styling

Install UI libraries:

```
yarn add @heroui/react framer-motion gsap
```

HeroUI components require client-side rendering:

```js
"use client";
```

---

## 🧭 Routing (App Router)

```
src/app/about/page.js   → /about
src/app/blog/page.js    → /blog
```

Example:

```js
export default function About() {
  return <h1>About Page</h1>;
}
```

---

## 🔗 API Routes (Next.js)

```
src/app/api/users/route.js
```

```js
export async function GET() {
  return Response.json({ users: [] });
}
```

Test:

```
http://localhost:3000/api/users
```

---

## 🏗 Build Frontend

```
yarn build
yarn start
```

---

## ⚙ Backend Setup (Spring Boot)

Create Spring Boot project using **Spring Initializr**:

* Project: Maven
* Language: Java
* Spring Boot: 3+
* Java: 17

---

## 📦 Backend Dependencies (pom.xml)

```xml
<dependencies>

    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>

    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>

    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security</artifactId>
    </dependency>

    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-api</artifactId>
        <version>0.11.5</version>
    </dependency>
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-impl</artifactId>
        <version>0.11.5</version>
    </dependency>
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-jackson</artifactId>
        <version>0.11.5</version>
    </dependency>

    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
    </dependency>

    <dependency>
        <groupId>org.projectlombok</groupId>
        <artifactId>lombok</artifactId>
        <scope>provided</scope>
    </dependency>

    <dependency>
        <groupId>org.modelmapper</groupId>
        <artifactId>modelmapper</artifactId>
        <version>3.1.1</version>
    </dependency>

</dependencies>
```

---

## ▶ Run Backend

```
mvn spring-boot:run
```

Backend URL:

```
http://localhost:8080
```

---

## 🔐 Authentication Flow

* Login API generates JWT
* JWT sent to frontend
* Stored in HTTP-only cookie
* Used for protected APIs
* Token destroyed on logout

---

## 🧪 Common Errors & Fixes

Module not found:

```
yarn install
```

Framer Motion missing:

```
yarn add framer-motion
```

HeroUI error:

```
yarn add @heroui/react
```

Clear cache (Windows):

```
rmdir /s /q node_modules
del yarn.lock
yarn install
```

---

## 🌍 Deployment

### Frontend

* Vercel
* Netlify
* AWS
* DigitalOcean

### Backend

* AWS EC2
* DigitalOcean Droplet
* Railway
* Render

---

## 📌 Best Practices

* Use App Router (`src/app`)
* Keep UI in `src/components`
* Use `"use client"` only when required
* Use DTOs in Spring Boot
* Never expose secrets in frontend
* Use environment variables

---

## 📄 License

Open-source. Free to use and modify.

---

## ❤️ Author

**Nejarul Islam**
Built with ❤️ using Next.js & Spring Boot
