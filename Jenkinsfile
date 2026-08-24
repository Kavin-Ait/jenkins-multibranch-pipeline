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
                sh 'npm run build'
            }
        }

        stage('Deploy') {
            steps {
                script {

                    def serverIp
                    def credentialId

                    if (env.BRANCH_NAME == 'development') {

                        serverIp = '65.0.182.148'
                        credentialId = 'dev-server-credentials'

                    } else if (env.BRANCH_NAME == 'release-candidate') {

                        serverIp = '13.232.171.227'
                        credentialId = 'rc-server-credentials'

                    } else if (env.BRANCH_NAME == 'production') {

                        serverIp = '13.233.230.22'
                        credentialId = 'prod-server-credentials'

                    } else {

                        error("No deployment server configured for branch: ${env.BRANCH_NAME}")
                    }

                    withCredentials([
                        usernamePassword(
                            credentialsId: credentialId,
                            usernameVariable: 'SSH_USER',
                            passwordVariable: 'SSH_PASSWORD'
                        )
                    ]) {

                        sh """
                            sshpass -p "\$SSH_PASSWORD" ssh \
                            -o StrictHostKeyChecking=no \
                            \$SSH_USER@${serverIp} '
                                set -e

                                if [ -d ${APP_DIR} ]; then

                                    cd ${APP_DIR}

                                    git fetch origin

                                    git checkout ${env.BRANCH_NAME}

                                    git pull origin ${env.BRANCH_NAME}

                                else

                                    git clone -b ${env.BRANCH_NAME} ${GIT_REPO} ${APP_DIR}

                                    cd ${APP_DIR}

                                fi

                                docker compose down || true

                                docker compose build --no-cache

                                docker compose up -d

                                docker ps
                            '
                        """
                    }
                }
            }
        }
    }

    post {

        success {
            echo "Deployment successful for branch: ${env.BRANCH_NAME}"
        }

        failure {
            echo "Pipeline failed for branch: ${env.BRANCH_NAME}"
        }
    }
}