FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /src
COPY pom.xml .
RUN mvn -q -B dependency:go-offline || true
COPY src ./src
RUN mvn -q -B -DskipTests package

FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /src/target/mint-server.jar /app/mint-server.jar
COPY libnetmobsec-4.4.7.so /app/libnetmobsec-4.4.7.so
# Render/Koyeb 等平台会注入 PORT；默认 10000（Render Docker 默认端口）
ENV PORT=10000
EXPOSE 10000
# Render 免费实例只有 512MB 内存，-Xmx256m 实测可用（RSS 约 130MB）
ENTRYPOINT ["java", "-Xmx256m", "-Dso=/app/libnetmobsec-4.4.7.so", "-jar", "/app/mint-server.jar"]
