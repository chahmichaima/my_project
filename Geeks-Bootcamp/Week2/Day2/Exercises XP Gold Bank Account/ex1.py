class BankAccount:
    def __init__(self, balance: int = 0, username: str = "", password: str = ""):
        if not isinstance(balance, int) or isinstance(balance, bool) or balance < 0:
            raise ValueError("Le solde initial doit être un entier positif ou nul.")
        self.balance = balance
        self.username = username
        self.password = password
        self.authenticated = False
    def authenticate(self, username: str, password: str) -> bool:
        if self.username == username and self.password == password:
            self.authenticated = True
            return True
        return False
    def _check_authenticated(self):
        if not self.authenticated:
            raise PermissionError("L'utilisateur doit être authentifié pour effectuer cette opération.")
    def deposit(self, amount: int):
        self._check_authenticated()
        if not isinstance(amount, int) or isinstance(amount, bool) or amount <= 0:
            raise ValueError("Le montant du dépôt doit être un entier strictement positif.")
        self.balance += amount
    def withdraw(self, amount: int):
        self._check_authenticated()
        if not isinstance(amount, int) or isinstance(amount, bool) or amount <= 0:
            raise ValueError("Le montant du retrait doit être un entier strictement positif.")
        if amount > self.balance:
            raise ValueError("Fonds insuffisants.")
        self.balance -= amount
class MinimumBalanceAccount(BankAccount):
    def __init__(
        self,
        balance: int = 0,
        username: str = "",
        password: str = "",
        minimum_balance: int = 0,
    ):
        super().__init__(balance=balance, username=username, password=password)
        self.minimum_balance = minimum_balance

    def withdraw(self, amount: int):
        self._check_authenticated()
        if not isinstance(amount, int) or isinstance(amount, bool) or amount <= 0:
            raise ValueError("Le montant du retrait doit être un entier strictement positif.")
        if self.balance - amount <= self.minimum_balance:
            raise ValueError(
                f"Le solde doit rester supérieur au solde minimum ({self.minimum_balance})."
            )
        self.balance -= amount
class ATM:
    def __init__(self, account_list: list, try_limit: int):
        if not isinstance(account_list, list) or not account_list:
            raise ValueError("account_list doit être une liste non vide de comptes.")
        for acc in account_list:
            if not isinstance(acc, (BankAccount, MinimumBalanceAccount)):
                raise TypeError(
                    "Chaque élément de account_list doit être une instance de BankAccount ou MinimumBalanceAccount."
                )
        self.account_list = account_list
        try:
            if isinstance(try_limit, bool) or not isinstance(try_limit, (int, float)) or try_limit <= 0:
                raise ValueError("try_limit doit être un nombre positif.")
            self.try_limit = try_limit
        except Exception as e:
            print(f"Avertissement ({e}) : try_limit défini par défaut à 2.")
            self.try_limit = 2
        self.current_tries = 0
        self.show_main_menu()
    def show_main_menu(self):
        while True:
            print("\n--- Menu Principal ATM ---")
            print("1. Log in")
            print("2. Exit")
            choice = input("Choisissez une option (1 ou 2) : ").strip()
            if choice == "1":
                username = input("Nom d'utilisateur : ").strip()
                password = input("Mot de passe : ").strip()
                self.log_in(username, password)
            elif choice == "2":
                print("Fermeture du distributeur. À bientôt !")
                break
            else:
                print("Choix invalide. Veuillez entrer 1 ou 2.")
    def log_in(self, username: str, password: str):
        for account in self.account_list:
            if account.authenticate(username, password):
                print(f"Connexion réussie. Solde actuel : {account.balance}")
                self.show_account_menu(account)
                return
        self.current_tries += 1
        print(f"Identifiants incorrects. Tentative {self.current_tries}/{self.try_limit}.")
        if self.current_tries >= self.try_limit:
            print("Nombre maximal de tentatives atteint. Arrêt du programme.")
            raise SystemExit("Max tries reached.")
    def show_account_menu(self, account: BankAccount):
        while True:
            print(f"\n--- Menu Compte ({account.username}) | Solde : {account.balance} ---")
            print("1. Déposer")
            print("2. Retirer")
            print("3. Quitter le compte")
            choice = input("Choisissez une option (1, 2 ou 3) : ").strip()
            if choice == "1":
                try:
                    amount = int(input("Montant à déposer : "))
                    account.deposit(amount)
                    print(f"Dépôt effectué. Nouveau solde : {account.balance}")
                except Exception as e:
                    print("Erreur :", e)
            elif choice == "2":
                try:
                    amount = int(input("Montant à retirer : "))
                    account.withdraw(amount)
                    print(f"Retrait effectué. Nouveau solde : {account.balance}")
                except Exception as e:
                    print("Erreur :", e)
            elif choice == "3":
                account.authenticated = False
                print("Déconnexion du compte.")
                break
            else:
                print("Choix invalide.")
if __name__ == "__main__":
    acc1 = BankAccount(balance=500, username="chaima", password="123")
    acc2 = MinimumBalanceAccount(balance=1000, username="admin", password="456", minimum_balance=200)
    ATM([acc1, acc2], try_limit=3)