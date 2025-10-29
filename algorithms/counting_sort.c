#include <errno.h>
#include <stdint.h>
#include <stddef.h>
#include <stdio.h>
#include <stdlib.h>

/**
 * counting_sort - Sort an array of integers in ascending order using counting sort.
 * @array: Pointer to the first element of the array that will be sorted in place.
 * @length: Number of elements in the array (must be greater than 0).
 *
 * The implementation runs in O(n + k) time, where n is the number of elements and k is the
 * size of the value domain. It automatically determines the minimum and maximum values in the
 * input array, allocates a histogram, and reconstructs the sorted sequence.
 *
 * The function performs defensive checks to avoid integer overflow when the range is extremely
 * large and returns immediately when the input is trivially sorted (length < 2).
 */
void counting_sort(int *array, size_t length) {
    if (array == NULL || length < 2) {
        return;
    }

    int min_value = array[0];
    int max_value = array[0];

    for (size_t i = 1; i < length; ++i) {
        if (array[i] < min_value) {
            min_value = array[i];
        }
        if (array[i] > max_value) {
            max_value = array[i];
        }
    }

    const int64_t range = (int64_t)max_value - (int64_t)min_value + 1;
    if (range <= 0) {
        /* Overflow or invalid range */
        fprintf(stderr, "counting_sort: invalid value range\n");
        return;
    }

    if ((uint64_t)range > SIZE_MAX / sizeof(size_t)) {
        fprintf(stderr, "counting_sort: domain too large for counting array\n");
        errno = ENOMEM;
        return;
    }

    const size_t histogram_size = (size_t)range;
    size_t *histogram = calloc(histogram_size, sizeof(size_t));
    if (histogram == NULL) {
        perror("counting_sort: failed to allocate histogram");
        return;
    }

    for (size_t i = 0; i < length; ++i) {
        histogram[array[i] - min_value]++;
    }

    size_t write_index = 0;
    for (int value = min_value; value <= max_value; ++value) {
        size_t count = histogram[value - min_value];
        while (count > 0) {
            array[write_index++] = value;
            --count;
        }
    }

    free(histogram);
}

#ifdef DEMO
static void print_array(const int *array, size_t length) {
    for (size_t i = 0; i < length; ++i) {
        printf("%d%s", array[i], (i + 1 == length) ? "\n" : " ");
    }
}

int main(void) {
    int data[] = {32, 5, 17, 3, 22, 5, 9, 17, 0, -4, 8};
    const size_t n = sizeof(data) / sizeof(data[0]);

    printf("Before: ");
    print_array(data, n);

    counting_sort(data, n);

    printf("After:  ");
    print_array(data, n);

    return 0;
}
#endif
