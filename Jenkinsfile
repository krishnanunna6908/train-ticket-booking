
pipeline {

    agent any

    stages {

        stage('Checkout') {

            steps {

                echo 'Downloading source code from GitHub'

                checkout scm

            }
        }

        stage('Java Version') {

            steps {

                bat 'java -version'

                bat 'mvn -version'

            }
        }

        stage('Build') {

            steps {

                echo 'Building Java application'

                bat 'mvn clean compile'

            }
        }

        stage('Test') {

            steps {

                echo 'Running test cases'

                bat 'mvn test'

            }
        }

        stage('Package') {

            steps {

                echo 'Creating executable JAR'

                bat 'mvn package -DskipTests'

            }
        }

        stage('Archive Artifact') {

            steps {

                archiveArtifacts artifacts: 'target/*.jar',
                                 fingerprint: true

            }
        }

    }

    post {

        success {

            echo 'Train Booking application built successfully!'

        }

        failure {

            echo 'Pipeline failed. Check Console Output.'

        }

        always {

            echo 'Jenkins pipeline execution completed.'

        }

    }

}
