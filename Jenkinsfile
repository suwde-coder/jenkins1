pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        timeout(time: 10, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '5'))
    }

    stages {
        stage('Install') {
            steps {
                dir('C:/Users/Suwde/Desktop/jenkins') {
                    bat 'npm install'
                }
            }
        }
        stage('Test & Lint') {
            steps {
                dir('C:/Users/Suwde/Desktop/jenkins') {
                    bat 'npm test'
                }
            }
        }
        stage('Bundle / Build') {
            steps {
                dir('C:/Users/Suwde/Desktop/jenkins') {
                    echo 'Uygulama paketleniyor...'
                    bat 'powershell -Command "if (!(Test-Path build_artifacts)) { New-Item -ItemType Directory -Path build_artifacts }; Compress-Archive -Path Jenkinsfile, app.js, package.json, public -DestinationPath build_artifacts/project.zip -Force"'
                    archiveArtifacts artifacts: 'build_artifacts/*.zip', fingerprint: true
                }
            }
        }
        stage('Deploy to Staging') {
            steps {
                dir('C:/Users/Suwde/Desktop/jenkins') {
                    echo 'Uygulama yeniden başlatılıyor...'
                    bat 'powershell -Command "$proc = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue; if ($proc) { Stop-Process -Id $proc.OwningProcess -Force }; Start-Process node -ArgumentList app.js -WindowStyle Hidden"'
                }
            }
        }
    }

    post {
        success {
            echo 'Harika! Build başarıyla tamamlandı ve uygulama yayına alındı.'
        }
        failure {
            echo 'Hata! Build başarısız oldu. Lütfen logları kontrol edin.'
        }
        always {
            echo 'Build işlemi sona erdi.'
        }
    }
}
