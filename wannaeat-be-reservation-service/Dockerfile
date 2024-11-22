# OpenJDK 17을 베이스 이미지로 설정
FROM openjdk:17

# tzdata 패키지 설치 및 타임존 설정
RUN ln -snf /usr/share/zoneinfo/Asia/Seoul /etc/localtime && echo Asia/Seoul > /etc/timezone

# JAR_FILE 변수를 실제 JAR 파일 이름으로 설정
ARG JAR_FILE=build/libs/wannaeat-be-reservation-service-0.0.1-SNAPSHOT.jar

# JAR 파일을 Docker 이미지에 복사
COPY ${JAR_FILE} wannaeat-be-reservation-service.jar

# JVM 옵션 및 Spring 프로파일 설정
ENTRYPOINT ["java", "-jar", "-Dspring.profiles.active=dev", "-Duser.timezone=Asia/Seoul", "/wannaeat-be-reservation-service.jar"]