# PowerShell script to organize tools into categories
Write-Host "Starting tool organization..." -ForegroundColor Green

# Define the mapping of tools to their categories
$toolMappings = @{
    # Finance - Loans & Debt
    "AutoLoanCalculator.tsx" = "finance/loans-debt"
    "BusinessLoanCalculator.tsx" = "finance/loans-debt"
    "CreditCardPayoffCalculator.tsx" = "finance/loans-debt"
    "DebtPayoffCalculator.tsx" = "finance/loans-debt"
    "LoanComparisonCalculator.tsx" = "finance/loans-debt"
    
    # Finance - Credit & Banking
    "APYCalculator.tsx" = "finance/credit-banking"
    "CDCalculator.tsx" = "finance/credit-banking"
    "CreditScoreSimulator.tsx" = "finance/credit-banking"
    "BalanceTransferCalculator.tsx" = "finance/credit-banking"
    
    # Finance - Currency & Crypto
    "CurrencyConverter.tsx" = "finance/currency-crypto"
    "CryptoProfitCalculator.tsx" = "finance/currency-crypto"
    "ForexTradingCalculator.tsx" = "finance/currency-crypto"
    
    # Finance - General Utilities
    "EmiCalculator.tsx" = "finance/general-utilities"
    "EmergencyFundCalculator.tsx" = "finance/general-utilities"
    "FDCalculator.tsx" = "finance/general-utilities"
    
    # Health Tools
    "HbA1cToAverageGlucoseConverter.tsx" = "health"
    "CaloriesBurnedCalculator.tsx" = "health"
    "CaffeineIntakeCalculator.tsx" = "health"
    "BreastfeedingCalorieCalculator.tsx" = "health"
    "BabyGrowthPercentileCalculator.tsx" = "health"
    "AgeInDaysSecondsCalculator.tsx" = "health"
    "AlcoholUnitCalculator.tsx" = "health"
    "CholesterolRatioCalculator.tsx" = "health"
    "ConceptionDateEstimator.tsx" = "health"
    "DailyCalorieNeedsCalculator.tsx" = "health"
    "DueDateCalculator.tsx" = "health"
    "EMIAffordabilityCalculator.tsx" = "health"
    "FiberIntakeCalculator.tsx" = "health"
    "FoodCalorieEstimator.tsx" = "health"
    
    # Converter Tools
    "WeightMassConverter.tsx" = "converter"
    "VolumeConverter.tsx" = "converter"
    "VoltageConverter.tsx" = "converter"
    "TorqueConverter.tsx" = "converter"
    "TimeConverter.tsx" = "converter"
    "TemperatureConverter.tsx" = "converter"
    "SurfaceAreaConverter.tsx" = "converter"
    "SpeedConverter.tsx" = "converter"
    "ResistanceConverter.tsx" = "converter"
    "PressureConverter.tsx" = "converter"
    "PowerConverter.tsx" = "converter"
    "InductanceConverter.tsx" = "converter"
    "FuelEfficiencyConverter.tsx" = "converter"
    "EnergyConverter.tsx" = "converter"
    "DataStorageConverter.tsx" = "converter"
    "CurrentConverter.tsx" = "converter"
    "CubeCubicUnitConverter.tsx" = "converter"
    "CapacitanceConverter.tsx" = "converter"
    "BodyMeasurementConverter.tsx" = "converter"
    "AreaConverter.tsx" = "converter"
    "AngleConverter.tsx" = "converter"
    "LengthDistanceConverter.tsx" = "converter"
    "TimezoneOffsetConverter.tsx" = "converter"
    "RatioSimplifierConverter.tsx" = "converter"
    "FrequencyConverter.tsx" = "converter"
    "ForceConverter.tsx" = "converter"
    "CookingMeasurementConverter.tsx" = "converter"
    "ClothingSizeConverter.tsx" = "converter"
    "CalendarWeekConverter.tsx" = "converter"
    
    # Network Tools
    "CNAMELookup.tsx" = "network"
    "WhatIsMyIP.tsx" = "network"
    "WHOISLookup.tsx" = "network"
    "TracerouteVisualizer.tsx" = "network"
    "ReverseDNSLookup.tsx" = "network"
    "PingSimulator.tsx" = "network"
    "NSLookup.tsx" = "network"
    "MXRecordChecker.tsx" = "network"
    "LocalIPFinder.tsx" = "network"
    "IPToHostnameLookup.tsx" = "network"
    "GeoIPLookup.tsx" = "network"
    "DNSLookup.tsx" = "network"
    "BandwidthSpeedTest.tsx" = "network"
    
    # Text Tools
    "JsonToCsvTool.tsx" = "text"
    "CookieInspector.tsx" = "text"
    
    # Physics Tools
    "PercentageCalculator.tsx" = "physics"
    "RomanNumeralConverter.tsx" = "physics"
    "NumberBaseConverter.tsx" = "physics"
    "BitwiseCalculator.tsx" = "physics"
    "BinaryToDecimal.tsx" = "physics"
    "OctalConverter.tsx" = "physics"
    "HexDecimalConverter.tsx" = "physics"
    "FractionToDecimalConverter.tsx" = "physics"
    "PerimeterCalculator.tsx" = "physics"
    
    # Biology Tools
    "GSTCalculator.tsx" = "biology"
    
    # Construction Tools
    "UnitPriceCalculator.tsx" = "construction"
    "TipCalculator.tsx" = "construction"
    "ShoeSizeConverter.tsx" = "construction"
    "RingSizeConverter.tsx" = "construction"
    "DiscountCalculator.tsx" = "construction"
    "DepreciationCalculator.tsx" = "construction"
    "CapitalGainsTaxCalculator.tsx" = "construction"
}

# Get all files in the tools directory
$toolsDir = "app/components/tools"
$files = Get-ChildItem -Path $toolsDir -Filter "*.tsx" | Where-Object { $_.Name -notlike "*FAQ*" -and $_.Name -notlike "*About*" }

Write-Host "Found $($files.Count) tool files to organize" -ForegroundColor Yellow

$movedCount = 0
$skippedCount = 0

foreach ($file in $files) {
    $fileName = $file.Name
    
    if ($toolMappings.ContainsKey($fileName)) {
        $targetDir = $toolMappings[$fileName]
        $targetPath = Join-Path $toolsDir $targetDir
        
        # Create target directory if it doesn't exist
        if (!(Test-Path $targetPath)) {
            New-Item -ItemType Directory -Path $targetPath -Force | Out-Null
        }
        
        $sourcePath = $file.FullName
        $destinationPath = Join-Path $targetPath $fileName
        
        try {
            Move-Item -Path $sourcePath -Destination $destinationPath -Force
            Write-Host "Moved $fileName to $targetDir" -ForegroundColor Green
            $movedCount++
        }
        catch {
            Write-Host "Failed to move $fileName" -ForegroundColor Red
        }
    }
    else {
        Write-Host "Skipped $fileName (no mapping found)" -ForegroundColor Yellow
        $skippedCount++
    }
}

Write-Host "Organization complete!" -ForegroundColor Green
Write-Host "Moved: $movedCount files" -ForegroundColor Green
Write-Host "Skipped: $skippedCount files" -ForegroundColor Yellow

# Show remaining files
$remainingFiles = Get-ChildItem -Path $toolsDir -Filter "*.tsx" | Where-Object { $_.Name -notlike "*FAQ*" -and $_.Name -notlike "*About*" }
if ($remainingFiles.Count -gt 0) {
    Write-Host "Remaining files:" -ForegroundColor Cyan
    $remainingFiles | ForEach-Object { Write-Host "  - $($_.Name)" -ForegroundColor Gray }
} 