$securePassword = Read-Host "Digite a senha do usuario root do MySQL" -AsSecureString
$password = [System.Net.NetworkCredential]::new('', $securePassword).Password

$env:DB_HOST = "localhost"
$env:DB_PORT = "3307"
$env:DB_USER = "root"
$env:DB_PASSWORD = $password
$env:DB_NAME = "bibliotech"

Write-Host "Iniciando BiblioTech na porta 3007..."
node server.js
