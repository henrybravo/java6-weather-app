# Multi-stage build: Build with Maven, then deploy to Tomcat 7 with Java 6
FROM maven:3.8-openjdk-8 AS builder

WORKDIR /build
COPY pom.xml .
COPY src ./src

# Build the WAR file (compile with Java 6 target)
RUN mvn clean package -DskipTests

# Runtime: Use Tomcat 7 which supports Java 6
FROM tomcat:7.0-jdk8-openjdk

# Remove default webapps
RUN rm -rf /usr/local/tomcat/webapps/*

# Copy WAR file
COPY --from=builder /build/target/weather.war /usr/local/tomcat/webapps/ROOT.war

EXPOSE 8080

CMD ["catalina.sh", "run"]
