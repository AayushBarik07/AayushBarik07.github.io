$c = Get-Content 'd:\Project\Portfolio\AayushBarik\src\components\Projects.jsx'
$c = $c -replace '#ff3b30', '#F4F1EB'
$c = $c -replace '#090b0a', '#0A39F5'
$c | Set-Content 'd:\Project\Portfolio\AayushBarik\src\components\Projects.jsx'
