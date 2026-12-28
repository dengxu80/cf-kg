FROM eclipse-temurin:17-jre
WORKDIR /app
COPY target/mint-server.jar /app/mint-server.jar
COPY libnetmobsec-4.4.7.so /app/libnetmobsec-4.4.7.so
ENV PORT=8787
EXPOSE 8787
ENTRYPOINT ["java", "-Xmx512m", "-Dso=/app/libnetmobsec-4.4.7.so", "-jar", "/app/mint-server.jar"]
