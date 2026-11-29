print("--- 1. Importation du module entier ---")
import operators
res_add1 = operators.addOperator(10, 5)
res_div1 = operators.divideOperator(10, 2)
print(f"Addition (module entier) : {res_add1}")
print(f"Division (module entier) : {res_div1}")
print("\n--- 2. Importation de fonctions spécifiques ---")
from operators import addOperator, divideOperator
res_add2 = addOperator(20, 8)
res_div2 = divideOperator(20, 4)
print(f"Addition (fonctions spécifiques) : {res_add2}")
print(f"Division (fonctions spécifiques) : {res_div2}")
print("\n--- 3. Utilisation d'un alias ---")
import operators as op
res_add3 = op.addOperator(15, 5)
res_div3 = op.divideOperator(15, 3)
print(f"Addition (avec alias) : {res_add3}")
print(f"Division (avec alias) : {res_div3}")