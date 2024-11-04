# OpenJDK 17을 베이스 이미지로 설정
FROM openjdk:17

# tzdata 패키지 설치 및 타임존 설정
RUN ln -snf /usr/share/zoneinfo/Asia/Seoul /etc/localtime && echo Asia/Seoul > /etc/timezone

# 빌드 시점에 JAR_FILE이라는 변수에 build/libs/ourClass.jar로 설정
ARG JAR_FILE=build/libs/ourClass.jar

# JAR 파일을 Docker 이미지에 복사
COPY ${JAR_FILE} ourClass.jar

# JVM 옵션 및 Spring 프로파일 설정
ENTRYPOINT ["java", "-jar", "-Dspring.profiles.active=dev", "-Duser.timezone=Asia/Seoul", "/ourClass.jar"]