import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Employee } from '../employee';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-emp',
  standalone: false,
  templateUrl: './emp.html',
  styleUrl: './emp.scss',
})
export class Emp {
  empForm: FormGroup;

  education: string[] = [
    'Matric',
    'Diploma',
    'Intermediate',
    'Graduate',
    'Post Graduate',
  ];

  constructor(
    private empService: Employee,
    private dialogRef: MatDialogRef<Emp>,
    private formBuilder: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.empForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', Validators.required],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      education: ['', Validators.required],
      company: ['', Validators.required],
      experience: ['', Validators.required],
      salary: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.empForm.patchValue(this.data);
  }

  onSubmit() {
  if (this.empForm.valid) {
    if (this.data) {
      // UPDATE (no change)
      this.empService
        .updateEmployee(this.data.id, this.empForm.value)
        .subscribe({
          next: () => {
            alert('Employee details updated!');
            this.dialogRef.close(true);
          },
          error: (err: any) => {
            console.error(err);
            alert("Error while updating the employee!");
          },
        });
    } else {
      this.empService.getEmployee().subscribe((employees: any[]) => {
        const newId =
          employees.length > 0
            ? Math.max(...employees.map(e => Number(e.id))) + 1
            : 1;

        const newEmployee = {
  ...this.empForm.value,
  id: newId,
};

        this.empService.addEmployee(newEmployee).subscribe({
          next: () => {
            alert('Employee added successfully!');
            this.empForm.reset();
            this.dialogRef.close(true);
          },
          error: (err: any) => {
            console.error(err);
            alert("Error while adding the employee!");
          },
        });
      });
    }
  }
}
}
