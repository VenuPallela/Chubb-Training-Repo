CREATE DATABASE CompanyDB;

GO
USE CompanyDB;


GO
CREATE TABLE Departments (
    DepartmentID   INT           IDENTITY (1, 1) PRIMARY KEY,
    DepartmentName VARCHAR (100) NOT NULL UNIQUE,
    Manager        VARCHAR (100)
);

CREATE TABLE Employees (
    EmployeeID   INT             IDENTITY (1, 1) PRIMARY KEY,
    EmployeeName VARCHAR (100)   NOT NULL,
    Salary       DECIMAL (10, 2),
    DepartmentID INT             NOT NULL,
    FOREIGN KEY (DepartmentID) REFERENCES Departments (DepartmentID)
);

CREATE TABLE Skills (
    SkillID   INT           IDENTITY (1, 1) PRIMARY KEY,
    SkillName VARCHAR (100) NOT NULL UNIQUE
);

CREATE TABLE EmployeeSkills (
    EmployeeID INT,
    SkillID INT,

    PRIMARY KEY (EmployeeID, SkillID),

    FOREIGN KEY (EmployeeID)
        REFERENCES Employees(EmployeeID),

    FOREIGN KEY (SkillID)
        REFERENCES Skills(SkillID)
);


INSERT INTO Departments (DepartmentName, Manager)
VALUES
('IT', 'Suresh'),
('HR', 'Ramesh'),
('Finance', 'Rajesh'),
('Sales', 'Mahesh');

INSERT INTO Employees
(EmployeeName, Salary, DepartmentID)
VALUES
('Rahul', 65000, 1),
('Priya', 45000, 2),
('Arjun', 85000, 1),
('Sneha', 55000, 3),
('Neha', 75000, 1),
('Vikram', 40000, 4),
('Amit', 60000, 3),
('Sara', 48000, 2);

INSERT INTO Skills (SkillName)
VALUES
('C#'),
('SQL'),
('Java'),
('Python'),
('Excel'),
('Accounting'),
('Recruitment');

INSERT INTO EmployeeSkills
(EmployeeID, SkillID)
VALUES
(1, 1),
(1, 2),
(2, 5),
(2, 7),
(3, 3),
(3, 2),
(4, 5),
(4, 6),
(5, 4),
(5, 2);

select * from Departments;
select * from Employees;
select * from Skills;
select * from EmployeeSkills;


--Exercise

create database ShoppingDB;
GO
use ShoppingDB;
GO

create table Customers(
CustomerID int primary key identity(1,1),
CustomerName varchar(100) not null,
Email varchar(100) unique,
City varchar(100)
);

create table Orders(
OrderID int primary key,
CustomerID int ,
OrderDate date,
Amount int,
foreign key(CustomerID)
references Customers(CustomerID),
 );

 Insert into Customers(CustomerName, Email, City)
 values
 ('Kiran', 'kiran@example.com','Hyderabad'),
 ('Meera','meera@exmple.com','Mumbai'),
 ('David','david@example.com','Banglore'),
('Farhan', 'farhan@example.com', 'Delhi'),
('Kavya', 'kavya@example.com', 'Chennai');
 

 INSERT INTO Orders (OrderID, CustomerID, OrderDate, Amount)
VALUES
(101, 1, '2026-12-01', 15000),
(102, 2, '2026-12-02', 8500),
(103, 1, '2026-12-03', 22000),
(104, 3, '2026-12-04', 4500),
(105, 4, '2026-12-05', 12000),
(106, 2, '2026-12-06', 7500);

select * from Customers;
select * from Orders;

update Customers
set City='Hyderabad'
where CustomerID=2;

select * from Customers;



--Joins
create database JoinsDB;
GO
use JoinsDB;
Go

CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY,
    EmployeeName VARCHAR(100),
    DepartmentID INT,
    Salary DECIMAL(10,2)
);

CREATE TABLE Departments (
    DepartmentID INT PRIMARY KEY,
    DepartmentName VARCHAR(100)
);

INSERT INTO Employees VALUES
(1, 'Rahul', 101, 60000),
(2, 'Priya', 102, 55000),
(3, 'Arjun', 101, 75000),
(4, 'Sneha', 103, 45000),
(5, 'David', NULL, 50000),
(6, 'Kiran', 999, 65000);

INSERT INTO Departments VALUES
(101, 'IT'),
(102, 'HR'),
(103, 'Finance'),
(104, 'Marketing'),
(105, 'Sales');


--inner join
select e.EmployeeName, d.DepartmentName
from Employees e
inner join Departments d
on e.DepartmentID=d.DepartmentID;

--left join
select e.EmployeeName, d.DepartmentName
from Employees e
left join Departments d
on e.DepartmentID=d.DepartmentID;

--right join
select e.EmployeeName, d.DepartmentName
from Employees e
right join Departments d
on e.DepartmentID=d.DepartmentID;

--full join
select e.EmployeeName, d.DepartmentName
from Employees e
full outer join Departments d
on e.DepartmentID=d.DepartmentID;


--common table expression
with HighSalaryEmployees as(
select EmployeeID,EmployeeName, Salary
from Employees
where salary>60000
)
select * from HighSalaryEmployees;

with EmployeeDetails as (
select
e.EmployeeName,
e.Salary,
d.DepartmentName
from Employees e
inner join Departments d
on e.DepartmentID=d.DepartmentID
)
select *
from EmployeeDetails
where DepartmentName='IT';


--stored procedure
create procedure GetAllEmployees
AS
BEGIN
    select *from Employees;
END;
GO

Exec GetAllEmployees

--passing paramenter in stored procedure
CREATE PROCEDURE GetEmployeesByDepartment
    @DepartmentID INT
AS
BEGIN
    SELECT *
    FROM   Employees
    WHERE  DepartmentID = @DepartmentID;
END
GO

exec GetEmployeesByDepartment 101;

exec GetEmployeesByDepartment 102;

exec GetEmployeesByDepartment 103;


--passing 2 parameters to sp
CREATE PROCEDURE GetEmployeeBySalary
    @minSalary DECIMAL (10, 2),
    @maxSalary DECIMAL (10, 2)
AS
BEGIN
    SELECT EmployeeName,
           Salary
    FROM   Employees
    WHERE  Salary BETWEEN @minSalary AND @maxSalary;
END


GO
EXECUTE GetEmployeeBySalary 45000, 75000;


--default parameters(when executed without a parameter)
CREATE PROCEDURE GetHighSalaryEmployees
    @minSalary DECIMAL (10, 2)=50000
AS
BEGIN
    SELECT *
    FROM   Employees
    WHERE  Salary > @minSalary;
END


GO
EXECUTE GetHighSalaryEmployees ;

EXECUTE GetHighSalaryEmployees 70000;

--finding Employee in sp
CREATE PROCEDURE FindEmployee
    @EmployeeID INT
AS
BEGIN
    IF EXISTS (SELECT 1
               FROM   Employees
               WHERE  EmployeeID = @EmployeeID)
        BEGIN
            SELECT *
            FROM   Employees
            WHERE  EmployeeID = @EmployeeID;
        END
    ELSE
        BEGIN
            PRINT 'Employee not found';
        END
END;
GO
exec FindEmployee 1;
exec FindEmployee 999;


--create banking db
create database BankingDB;
go 

use BankingDB;
go

create table Accounts(  
    AccountID int primary key,
    AccountHolder varchar(100),
    Balance decimal(12,2)
);

INSERT INTO Accounts VALUES
(101, 'Rahul', 50000),
(102, 'Priya', 30000),
(103, 'Arjun', 75000);

SELECT * FROM Accounts;

begin transaction;
update Accounts
set Balance=Balance-10000
where AccountID=101

update Accounts
set Balance=Balance+10000
where AccountID=102;
commit transaction;

select * from Accounts;
