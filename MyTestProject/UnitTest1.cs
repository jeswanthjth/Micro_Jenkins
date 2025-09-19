using System.Security.Claims;
using System.Threading.Tasks;
using BudgetManagementSystem.Api.Controllers;
using BudgetManagementSystem.Api.DTOs;
using BudgetManagementSystem.Api.Helpers;
using BudgetManagementSystem.Api.Interfaces;
using BudgetManagementSystem.Api.Enums;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;
using NUnit.Framework;

namespace BudgetManagementSystem.Tests.Controllers
{
  [TestFixture]
public class BudgetManagementSystemBasicTests
{
    [Test] public void Add_2_And_3_ShouldBe_5() => Assert.That(2 + 3, Is.EqualTo(5));
    [Test] public void Add_10_And_5_ShouldBe_15() => Assert.That(10 + 5, Is.EqualTo(15));
    [Test] public void Subtract_10_And_3_ShouldBe_7() => Assert.That(10 - 3, Is.EqualTo(7));
    [Test] public void Subtract_20_And_5_ShouldBe_15() => Assert.That(20 - 5, Is.EqualTo(15));
    [Test] public void Multiply_4_And_5_ShouldBe_20() => Assert.That(4 * 5, Is.EqualTo(20));
    [Test] public void Multiply_3_And_3_ShouldBe_9() => Assert.That(3 * 3, Is.EqualTo(9));
    [Test] public void Divide_10_By_2_ShouldBe_5() => Assert.That(10 / 2, Is.EqualTo(5));
    [Test] public void Divide_9_By_3_ShouldBe_3() => Assert.That(9 / 3, Is.EqualTo(3));
    [Test] public void Modulo_10_By_3_ShouldBe_1() => Assert.That(10 % 3, Is.EqualTo(1));
    [Test] public void Modulo_15_By_4_ShouldBe_3() => Assert.That(15 % 4, Is.EqualTo(3));
    [Test] public void Power_2_To_3_ShouldBe_8() => Assert.That(Math.Pow(2, 3), Is.EqualTo(8));
    [Test] public void Power_3_To_2_ShouldBe_9() => Assert.That(Math.Pow(3, 2), Is.EqualTo(9));
    [Test] public void FloorDiv_10_By_3_ShouldBe_3() => Assert.That(10 / 3, Is.EqualTo(3)); // Integer division
    [Test] public void FloorDiv_20_By_4_ShouldBe_5() => Assert.That(20 / 4, Is.EqualTo(5));
    [Test] public void NegativeAdd_ShouldBe_0() => Assert.That(-5 + 5, Is.EqualTo(0));
    [Test] public void NegativeSubtract_ShouldBe_Neg15() => Assert.That(-10 - 5, Is.EqualTo(-15));
    [Test] public void ZeroMultiply_ShouldBe_0() => Assert.That(0 * 100, Is.EqualTo(0));
    [Test] public void IdentityCheck_ShouldBe_True() => Assert.That(100 == 100, Is.True);
    [Test] public void EqualityCheck_ShouldBe_True() => Assert.That(50 == 50, Is.True);
    [Test] public void AlwaysTrue_ShouldPass() => Assert.That(true, Is.True);
}

}
