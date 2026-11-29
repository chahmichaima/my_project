class TextAnalyzer:
    """Représente un texte et fournit des méthodes d'analyse."""
    def __init__(self, text: str):
        if not isinstance(text, str) or not text.strip():
            raise ValueError("Le texte ne peut pas être vide.")
        self.text = text
    def __str__(self) -> str:
        return f"TextAnalyzer object with {self.word_count()} words"
    def __len__(self) -> int:
        return len(self.text)
    def word_count(self) -> int:
        return len(self.text.split())
    def count_word(self, word: str) -> int:
        if not isinstance(word, str) or not word.strip():
            raise ValueError("Le mot à rechercher ne peut pas être vide.")
        return self.text.split().count(word)