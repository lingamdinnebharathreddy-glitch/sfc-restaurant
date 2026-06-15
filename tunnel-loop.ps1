while ($true) {
    Write-Host "Starting localtunnel..."
    npx localtunnel --port 5173 --subdomain sfcfamilyrestaurant
    Write-Host "Localtunnel crashed. Restarting in 3 seconds..."
    Start-Sleep -Seconds 3
}
