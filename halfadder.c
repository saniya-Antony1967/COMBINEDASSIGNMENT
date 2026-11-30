#include <stdio.h>

int main() {
    int a, b, sum, carry;

    printf("Enter input A (0 or 1): ");
    scanf("%d", &a);

    printf("Enter input B (0 or 1): ");
    scanf("%d", &b);

    sum = a ^ b;
    carry = a & b;

    printf("\nSum = %d", sum);
    printf("\nCarry = %d\n", carry);

    return 0;
}