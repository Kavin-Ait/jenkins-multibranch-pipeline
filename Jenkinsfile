pipeline {

    agent any

    environment {
        APP_NAME = 'jenkins-multibranch-app'
        APP_DIR  = 'jenkins-multibranch-project'
        GIT_REPO = 'git@github.com:Kavin-Ait/jenkins-multibranch-project.git'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Test') {
            steps {
                sh 'npm install'
                sh 'npm test'
            }
        }

        stage('Deploy to Server 1') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'aws-deploy',
                        usernameVariable: 'SSH_USER',
                        passwordVariable: 'SSH_PASSWORD'
                    )
                ]) {
                    sh '''
                        sshpass -p "$SSH_PASSWORD" ssh \
                        -o StrictHostKeyChecking=no \
                        $SSH_USER@13.201.121.182 "
                            if [ -d $APP_DIR ]; then
                                cd $APP_DIR
                                git pull
                            else
                                git clone $GIT_REPO $APP_DIR
                                cd $APP_DIR
                            fi

                            docker stop $APP_NAME || true
                            docker rm $APP_NAME || true

                            docker build -t $APP_NAME:latest .

                            docker run -d \
                                --name $APP_NAME \
                                -p 3000:3000 \
                                $APP_NAME:latest
                        "
                    '''
                }
            }
        }

        stage('Deploy to Server 2') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'aws-deploy',
                        usernameVariable: 'SSH_USER',
                        passwordVariable: 'SSH_PASSWORD'
                    )
                ]) {
                    sh '''
                        sshpass -p "$SSH_PASSWORD" ssh \
                        -o StrictHostKeyChecking=no \
                        $SSH_USER@13.206.196.46 "
                            if [ -d $APP_DIR ]; then
                                cd $APP_DIR
                                git pull
                            else
                                git clone $GIT_REPO $APP_DIR
                                cd $APP_DIR
                            fi

                            docker stop $APP_NAME || true
                            docker rm $APP_NAME || true

                            docker build -t $APP_NAME:latest .

                            docker run -d \
                                --name $APP_NAME \
                                -p 3000:3000 \
                                $APP_NAME:latest
                        "
                    '''
                }
            }
        }

        stage('Deploy to Server 3') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'aws-deploy',
                        usernameVariable: 'SSH_USER',
                        passwordVariable: 'SSH_PASSWORD'
                    )
                ]) {
                    sh '''
                        sshpass -p "$SSH_PASSWORD" ssh \
                        -o StrictHostKeyChecking=no \
                        $SSH_USER@13.235.16.138 "
                            if [ -d $APP_DIR ]; then
                                cd $APP_DIR
                                git pull
                            else
                                git clone $GIT_REPO $APP_DIR
                                cd $APP_DIR
                            fi

                            docker stop $APP_NAME || true
                            docker rm $APP_NAME || true

                            docker build -t $APP_NAME:latest .

                            docker run -d \
                                --name $APP_NAME \
                                -p 3000:3000 \
                                $APP_NAME:latest
                        "
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Application deployed successfully to all 3 servers!'
        }

        failure {
            echo 'Pipeline failed!'
        }
    }
}