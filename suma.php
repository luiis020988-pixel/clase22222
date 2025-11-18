Ejercicio 3.- Crea un programa que calcule la suma de dos números.
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
</head>
<body>
    <form action="" method="get">
        <input type="number" name="numero1" placeholder="Introduce el primer número">
        <input type="number" name="numero2" placeholder="Introduce el segundo número">
        <input type="submit" value="Enviar">
    </form>

    <?php
    if (isset($_GET["numero1"]) && isset($_GET["numero2"])) {
        $numero1 = $_GET["numero1"];
        $numero2 = $_GET["numero2"];
        $suma = $numero1 + $numero2;
        echo "La suma de los números es " . $suma;
    }
    ?>
</body>
</html>