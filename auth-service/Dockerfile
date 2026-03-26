# Stage 1: Build the application
# We use a Maven image to compile and package the code
FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /app

# Copy pom.xml first — Docker caches this layer
# If pom.xml hasn't changed, Maven dependencies aren't re-downloaded
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Now copy source code and build
COPY src ./src
RUN mvn clean package -DskipTests -B

# Stage 2: Run the application
# We use a smaller JRE image — no need for full JDK at runtime
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

# Copy only the built jar from Stage 1
COPY --from=build /app/target/*.jar app.jar

# Expose the port this service runs on
EXPOSE 8081

# Start the application
ENTRYPOINT ["java", "-jar", "app.jar"]