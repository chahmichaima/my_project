my_list = [2, 3, 1, 2, "four", 42, 1, 5, 3, "noonumber"]
def sum_list_safely(lst):
    total = 0
    for item in lst:
        try:
            total += float(item) 
        except (ValueError, TypeError):
            pass
    return total
print("Sum:", sum_list_safely(my_list))