# --- PHASE 1: Compilation ---
FROM maven:3.9-eclipse-temurin-21-alpine AS builder

# Build directory
WORKDIR /build

# Copies configuration file of Maven
COPY pom.xml .
RUN mvn dependency:go-offline

# Copy the source code and generate the .jar (skipping the tests to go faster)
COPY src ./src
RUN mvn clean package -DskipTests

# --- PHASE 2: Final Image (Execution) ---
FROM eclipse-temurin:21-jre-alpine

# For security, we create an app directory and a non-root user
WORKDIR /app
RUN addgroup -S spring && adduser -S spring -G spring

# Copies the .jar of phase 1
COPY --from=builder /build/target/*.jar app.jar

# We give permissions to the user
RUN chown spring:spring app.jar
USER spring

# Configures the port
ENV PORT=9082
EXPOSE 9082

ENTRYPOINT ["java", "-Dserver.port=${PORT}", "-jar", "app.jar"]